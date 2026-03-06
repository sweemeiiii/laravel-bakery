<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with('category')->orderBy('created_at', 'desc')->get();
        return Inertia::render('Admin/Products/Index', [
            'products' => $products
        ]);
    }

    public function create()
    {
        $categories = Category::all();
        return Inertia::render('Admin/Products/Create', [
            'categories' => $categories
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'other_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $productData = $request->except(['image', 'other_images']);
        $productData['slug'] = Str::slug($request->name) . '-' . Str::random(5);
        $productData['is_active'] = true;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $productData['image'] = $path;
        }

        $product = Product::create($productData);

        if ($request->has('variants')) {
            $totalStock = 0;
            foreach ($request->variants as $variant) {
                $product->variants()->create([
                    'name' => $variant['name'],
                    'price' => $variant['price'],
                    'stock' => $variant['stock'],
                ]);
                $totalStock += (int) $variant['stock'];
            }
            // Update main product stock if variants exist
            if (count($request->variants) > 0) {
                $product->update(['stock' => $totalStock]);
            }
        }

        if ($request->hasFile('other_images')) {
            foreach ($request->file('other_images') as $image) {
                $path = $image->store('products', 'public');
                $product->images()->create([
                    'image_path' => $path,
                ]);
            }
        }

        return redirect()->route('admin.products.index')->with('success', 'Product created successfully.');
    }

    public function edit(Product $product)
    {
        $product->load(['images', 'variants']);
        $categories = Category::all();
        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $categories
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'other_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $productData = $request->except(['image', 'other_images', '_method']);
        
        if ($request->name !== $product->name) {
             $productData['slug'] = Str::slug($request->name) . '-' . Str::random(5);
        }

        if ($request->hasFile('image')) {
            if ($product->image) {
                $oldPath = $product->image;
                if (strpos($oldPath, '/storage/') === 0) {
                     $oldPath = substr($oldPath, 9);
                }
                
                if (Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }
            $path = $request->file('image')->store('products', 'public');
            $productData['image'] = $path;
        }

        $product->update($productData);

        if ($request->has('variants')) {
            // Simple sync: delete all and recreate (easiest for now unless tracking variant IDs is critical)
            $product->variants()->delete();
            
            $totalStock = 0; // Initialize total stock counter

            foreach ($request->variants as $variant) {
                // Ensure we have name, price, stock
                if (!empty($variant['name'])) {
                    $details = [
                        'name' => $variant['name'],
                        'price' => $variant['price'] ?? $product->price,
                        'stock' => $variant['stock'] ?? 0,
                    ];
                    $product->variants()->create($details);
                    $totalStock += (int) $details['stock'];
                }
            }

            // Update the main product's total stock to match the sum of variants
            if ($product->variants()->count() > 0) {
                $product->update(['stock' => $totalStock]);
            }
        }

        if ($request->hasFile('other_images')) {
            foreach ($request->file('other_images') as $image) {
                $path = $image->store('products', 'public');
                $product->images()->create([
                    'image_path' => $path,
                ]);
            }
        }

        return redirect()->route('admin.products.index')->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product)
    {
        if ($product->image) {
            $path = $product->image;
            if (strpos($path, '/storage/') === 0) {
                 $path = substr($path, 9);
            }
            if (Storage::disk('public')->exists($path)) {
                Storage::disk('public')->delete($path);
            }
        }

        foreach ($product->images as $image) {
             $path = $image->image_path;
             if (strpos($path, '/storage/') === 0) {
                 $path = substr($path, 9);
             }
             if (Storage::disk('public')->exists($path)) {
                 Storage::disk('public')->delete($path);
             }
        }
        
        $product->delete();
        return redirect()->route('admin.products.index')->with('success', 'Product deleted successfully.');
    }

    public function destroyImage($id)
    {
        $image = \App\Models\ProductImage::findOrFail($id);
        
        $path = $image->image_path;
        if (strpos($path, '/storage/') === 0) {
             $path = substr($path, 9);
        }
        
        if (Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
        
        $image->delete();
        
        return back()->with('success', 'Image deleted successfully.');
    }
}
