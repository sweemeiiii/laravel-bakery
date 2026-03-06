import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';

export default function ProductModal({ product, onClose }) {
    const [quantity, setQuantity] = useState(1);
    const hasVariants = product && product.variants && product.variants.length > 0;
    const [size, setSize] = useState(hasVariants ? product.variants[0].name : null);
    const [processing, setProcessing] = useState(false);

    const increment = () => setQuantity(q => q + 1);
    const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

    const handleAddToCart = () => {
        setProcessing(true);
        
        let variantId = null;
        if (hasVariants) {
            const selectedVariant = product.variants.find(v => v.name === size);
            variantId = selectedVariant ? selectedVariant.id : null;
        }

        router.post(route('cart.add'), {
            product_id: product.id,
            quantity: quantity,
            variant_id: variantId
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setProcessing(false);
                onClose();
            },
            onError: () => {
                setProcessing(false);
            }
        });
    };

    if (!product) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                
                {/* Background overlay */}
                <div 
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
                    aria-hidden="true" 
                    onClick={onClose}
                ></div>

                {/* Modal panel */}
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full relative">
                    
                    {/* Close button */}
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="flex flex-col md:flex-row bg-gray-50">
                        {/* Image Section */}
                        <div className="w-full md:w-1/2 p-6 md:p-8 flex items-center justify-center bg-white">
                            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg">
                                <img 
                                    src={product.image_url || '/images/pineappleball.jpeg'} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center">
                            <h2 className="text-3xl font-serif text-gray-900 mb-2">{product.name}</h2>
                            
                            {/* Rating (Placeholder) */}
                            <div className="flex items-center mb-4">
                                <div className="flex text-yellow-900">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="ml-2 text-xs text-gray-500">(2)</span>
                            </div>

                            <p className="text-xl font-medium text-gray-900 mb-2">RM{parseFloat(product.price).toFixed(2)} MYR</p>
                            <p className="text-xs text-gray-500 mb-6">Shipping calculated at checkout.</p>

                            {/* Size Selector - Only show if variants exist */}
                            {hasVariants && (
                                <div className="mb-6">
                                    <div className="text-sm font-medium text-gray-700 mb-2">Size</div>
                                    <div className="flex space-x-3">
                                        {product.variants.map((variant) => (
                                            <button
                                                key={variant.id}
                                                onClick={() => setSize(variant.name)}
                                                className={`px-6 py-2 rounded-full text-sm font-medium border ${
                                                    size === variant.name 
                                                    ? 'bg-amber-900 text-white border-amber-900' 
                                                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                                                }`}
                                            >
                                                {variant.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Quantity Selector */}
                            <div className="mb-8">
                                <div className="text-sm font-medium text-gray-700 mb-2">Quantity</div>
                                <div className="flex items-center border border-gray-300 rounded-full w-24 sm:w-32">
                                    <button onClick={decrement} className="w-8 sm:w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900">-</button>
                                    <span className="flex-1 text-center font-medium">{quantity}</span>
                                    <button onClick={increment} className="w-8 sm:w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900">+</button>
                                </div>
                            </div>

                            <button 
                                onClick={handleAddToCart}
                                disabled={processing}
                                className={`w-full bg-red-700 text-white rounded-full py-3 px-4 font-bold hover:bg-red-800 transition duration-300 shadow-md ${processing ? 'opacity-75 cursor-not-allowed' : ''}`}
                            >
                                {processing ? 'Adding...' : 'Add to cart'}
                            </button>

                            <div className="mt-6 flex flex-col space-y-2">
                                <Link 
                                    href={route('products.show', product.id)}
                                    className="text-blue-600 underline text-sm hover:text-blue-800"
                                >
                                    View full details →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
