import React from 'react';
import MainLayout from '../Layouts/MainLayout';
import { Link, router } from '@inertiajs/react';

export default function Cart({ cart }) {
    const items = cart.items || [];
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        router.post(route('cart.update', itemId), { quantity: newQuantity }, { preserveScroll: true });
    };

    const removeItem = (itemId) => {
        if (confirm('Are you sure you want to remove this item?')) {
            router.delete(route('cart.remove', itemId), { preserveScroll: true });
        }
    };

    return (
        <MainLayout>
            <div className="bg-gray-50 min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Header */}
                    <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
                        <h1 className="text-4xl font-serif text-amber-950">Your cart</h1>
                        <Link href={route('products.index')} className="text-sm text-red-500 hover:text-red-700 underline underline-offset-4 decoration-1">
                            Continue shopping
                        </Link>
                    </div>

                    {items.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-gray-500 mb-6 text-lg">Your cart is currently empty.</p>
                            <Link href={route('products.index')} className="inline-block bg-amber-900 text-white px-8 py-3 rounded-full font-medium hover:bg-amber-800 transition-colors">
                                Start Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Table Headers (Hidden on small screens) */}
                            <div className="hidden md:grid grid-cols-12 gap-8 text-xs font-medium text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-2">
                                <div className="col-span-6">Product</div>
                                <div className="col-span-3 text-center">Quantity</div>
                                <div className="col-span-3 text-right">Total</div>
                            </div>

                            {/* Cart Items */}
                            <div className="space-y-6">
                                {items.map(item => (
                                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-gray-200 pb-6 last:border-0">
                                        
                                        {/* Product Image & Details */}
                                        <div className="col-span-12 md:col-span-6 flex gap-6">
                                            <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden shadow-sm">
                                                <img 
                                                    src={item.product.image_url || '/images/pineappleball.jpeg'} // Fallback image if null
                                                    alt={item.product.name} 
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex flex-col justify-center">
                                                <h3 className="text-xl font-serif text-amber-950 mb-1 leading-tight">
                                                    {item.product.name}
                                                </h3>
                                                <p className="text-sm text-gray-500 mb-1">
                                                    RM {parseFloat(item.price).toFixed(2)} MYR
                                                </p>
                                                {item.variant && (
                                                    <p className="text-sm text-gray-500">
                                                        Size: {item.variant.name}
                                                    </p>
                                                )}
                                                {/* Description placeholder if you have one, e.g. item.product.short_desc */}
                                            </div>
                                        </div>

                                        {/* Quantity & Remove */}
                                        <div className="col-span-6 md:col-span-3 flex items-center justify-between md:justify-center gap-4">
                                            <div className="flex items-center border border-gray-300 rounded-full bg-transparent px-2">
                                                <button 
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-10 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors"
                                                >
                                                    -
                                                </button>
                                                <span className="w-8 text-center text-gray-900 font-medium">{item.quantity}</span>
                                                <button 
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-10 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button 
                                                onClick={() => removeItem(item.id)}
                                                className="text-gray-400 hover:text-red-600 transition-colors p-2"
                                                title="Remove item"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* Total Price */}
                                        <div className="col-span-6 md:col-span-3 text-right">
                                            <p className="text-lg font-medium text-gray-900">
                                                RM {(item.price * item.quantity).toFixed(2)} MYR
                                            </p>
                                        </div>

                                    </div>
                                ))}
                            </div>

                            {/* Footer / Subtotal */}
                            <div className="flex flex-col items-end pt-8 border-t border-gray-200 mt-8">
                                <div className="text-xl mb-2 flex items-center gap-4">
                                    <span className="text-gray-500 text-base">Subtotal</span>
                                    <span className="font-medium text-gray-900">RM {subtotal.toFixed(2)} MYR</span>
                                </div>
                                <p className="text-sm text-gray-500 mb-6 italic">
                                    Shipping fee is calculated at checkout
                                </p>
                                <Link 
                                    href={route('checkout')} 
                                    className="bg-red-700 text-white px-10 py-4 rounded-full font-bold hover:bg-red-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                >
                                    Check out
                                </Link>
                                
                                <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-4 max-w-lg text-sm text-amber-900">
                                    <h4 className="font-bold mb-1 flex items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                                        </svg>
                                        Important Delivery Information
                                    </h4>
                                    <p>
                                        Orders usually arrive in 1–3 business days after shipping. During peak holiday periods, please allow extra time for your order to arrive. Thank you for your understanding. 🍪
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
