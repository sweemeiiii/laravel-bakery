<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\DiscountCode;
use Inertia\Inertia;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Str;

class CartController extends Controller
{
    public function addToCart(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1',
            'variant_id' => 'nullable|exists:product_variants,id',
        ]);

        $product = Product::findOrFail($request->product_id);

        // 1️⃣ Check if product is available
        if ($product->available_date && now()->lt($product->available_date)) {
            return response()->json(['error' => 'Product not available yet'], 400);
        }

        $price = $product->price;
        $stock = $product->stock;
        
        // Check variant if selected
        if ($request->variant_id) {
            $variant = $product->variants()->where('id', $request->variant_id)->first();
            if (!$variant) {
                return response()->json(['error' => 'Invalid variant selected'], 400);
            }
            $price = $variant->price;
            $stock = $variant->stock;
        }

        // 2️⃣ Check stock
        if ($stock <= 0) {
            return response()->json(['error' => 'Product is sold out'], 400);
        }

        // 3️⃣ Get or create cart (guest or logged-in)
        $cart = Cart::firstOrCreate(
            ['session_id' => session()->getId()],
            ['user_id' => auth()->id()]
        );
        
        // If user is logged in but cart has no user_id, update it
        if (auth()->check() && !$cart->user_id) {
            $cart->update(['user_id' => auth()->id()]);
        }

        // 4️⃣ Check max_per_order
        $cartQty = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $product->id)
            ->when($request->variant_id, function($query) use ($request) {
                return $query->where('variant_id', $request->variant_id);
            }, function($query) {
                return $query->whereNull('variant_id');
            })
            ->sum('quantity');

        if ($product->max_per_order && ($cartQty + $request->quantity) > $product->max_per_order) {
            return response()->json(['error' => 'Maximum order limit reached'], 400);
        }

        // 5️⃣ Add or update cart item
        CartItem::updateOrCreate(
            [
                'cart_id' => $cart->id,
                'product_id' => $product->id,
                'variant_id' => $request->variant_id
            ],
            [
                'quantity' => $cartQty + $request->quantity,
                'price' => $price
            ]
        );

        return to_route('cart.index');
    }

    public function index()
    {
        $cart = Cart::with(['items.product', 'items.variant'])
            ->where('session_id', session()->getId())
            ->first();

        if (!$cart) {
            $cart = [
                'items' => []
            ];
        }

        return Inertia::render('Cart', [
            'cart' => $cart
        ]);
    }

    public function checkout()
    {
        $cart = Cart::with('items.product')
            ->where('session_id', session()->getId())
            ->firstOrFail();

        return Inertia::render('Checkout', [
            'cart' => $cart
        ]);
    }

    public function updateItem(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $cartItem = CartItem::findOrFail($id);
        
        // Ensure this item belongs to the current user's cart
        $cart = Cart::where('id', $cartItem->cart_id)
            ->where(function ($query) {
                $query->where('session_id', session()->getId())
                      ->orWhere('user_id', auth()->id());
            })
            ->firstOrFail();

        $cartItem->update(['quantity' => $request->quantity]);

        return back();
    }

    public function removeItem($id)
    {
        $cartItem = CartItem::findOrFail($id);
        
        // Ensure this item belongs to the current user's cart
        $cart = Cart::where('id', $cartItem->cart_id)
            ->where(function ($query) {
                $query->where('session_id', session()->getId())
                      ->orWhere('user_id', auth()->id());
            })
            ->firstOrFail();

        $cartItem->delete();

        return back();
    }

    public function processCheckout(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'firstName' => 'required',
            'lastName' => 'required',
            'address' => 'required',
            'city' => 'required',
            'postalCode' => 'required',
            'phone' => 'required',
            'payment_method' => 'required|in:tng,fpx',
            'discount_code' => 'nullable|string|exists:discount_codes,code',
        ]);

        $cart = Cart::with(['items.product', 'items.variant'])
            ->where(function ($query) {
                $query->where('session_id', session()->getId())
                      ->orWhere('user_id', auth()->id());
            })
            ->first();

        if ($cart) {
            $subtotal = $cart->items->sum(function($item) {
                return $item->price * $item->quantity;
            });
            
            // Basic Shipping Logic (Backend)
            $postalCode = (int) $request->postalCode;
            $isEast = ($postalCode >= 87000 && $postalCode <= 98859);
            $deliveryFee = 0;
            
            if ($isEast) {
                // Simplified weight: 0.6kg/item
                $totalWeight = $cart->items->sum('quantity') * 0.6;
                if ($totalWeight <= 1) $deliveryFee = 15;
                elseif ($totalWeight <= 2) $deliveryFee = 28;
                elseif ($totalWeight <= 3) $deliveryFee = 47;
                elseif ($totalWeight <= 4) $deliveryFee = 61;
                elseif ($totalWeight <= 5) $deliveryFee = 75;
                else $deliveryFee = 0; 
            } else {
                $deliveryFee = ($subtotal >= 90) ? 0 : 8;
            }

            // Discount
            $discountAmount = 0;
            $discountCodeUsed = null;

            if ($request->discount_code) {
                $code = DiscountCode::where('code', $request->discount_code)->first();
                if ($code && $code->isValid()) {
                    $discountCodeUsed = $code->code;
                    $discountAmount = ($code->type === 'fixed') 
                        ? $code->value 
                        : $subtotal * ($code->value / 100);
                    $code->decrement('quantity');
                }
            }
            
            $total = max(0, $subtotal + $deliveryFee - $discountAmount);
            
            // Create Order
            $order = Order::create([
                'user_id' => auth()->id(),
                'order_number' => 'ORD-' . strtoupper(Str::random(10)),
                'subtotal' => $subtotal,
                'delivery_fee' => $deliveryFee,
                'total' => $total,
                'discount_code' => $discountCodeUsed,
                'discount_amount' => $discountAmount,
                'payment_status' => 'paid',
                'order_status' => 'processing',
                'delivery_date' => now()->addDays(3),
                'shipping_details' => [
                    'email' => $request->email,
                    'firstName' => $request->firstName,
                    'lastName' => $request->lastName,
                    'address' => $request->address,
                    'city' => $request->city,
                    'postalCode' => $request->postalCode,
                    'phone' => $request->phone,
                    'payment_method' => $request->payment_method
                ]
            ]);

            // Create Order Items
            foreach ($cart->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'variant_id' => $item->variant_id,
                    'quantity' => $item->quantity,
                    'price' => $item->price
                ]);
            }

            // Clear Cart
            $cart->items()->delete();
            $cart->delete();
        }

        return to_route('payment.success')->with('success', 'Payment successful!');
    }

    public function applyCoupon(Request $request)
    {
        $request->validate([
            'code' => 'required|string|exists:discount_codes,code',
        ]);

        $discountCode = DiscountCode::where('code', $request->code)->first();

        if (!$discountCode->isValid()) {
            return response()->json(['message' => 'This discount code is invalid or expired/sold out.'], 422);
        }

        return response()->json([
            'message' => 'Discount applied',
            'discount_code' => $discountCode
        ]);
    }

    public function paymentSuccess()
    {
        return Inertia::render('PaymentSuccess');
    }
}
