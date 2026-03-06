import React, { useState, useEffect } from 'react';
import MainLayout from '../Layouts/MainLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function ProductDetails({ product }) {
    
    // Initialize with main image - if no image, we can just use null or a placeholder if you prefer
    const [currentImage, setCurrentImage] = useState(product.image_url || null);
    const [quantity, setQuantity] = useState(1);
    const hasVariants = product.variants && product.variants.length > 0;
    const [size, setSize] = useState(hasVariants ? product.variants[0].name : null);
    const [processing, setProcessing] = useState(false);

    // Update current image when product changes
    useEffect(() => {
        setCurrentImage(product.image_url || null);
    }, [product]);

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
            },
            onError: () => {
                setProcessing(false);
            }
        });
    };

    // Combine main image with other images
    const allImages = [
        product.image_url,
        ...(product.images ? product.images.map(img => img.image_url) : [])
    ].filter(Boolean); // Remove null/undefined

    return (
        <MainLayout>
            <Head title={product.name} />
            
            <div className="bg-white min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumbs */}
                    <nav className="flex mb-8 text-sm text-gray-500">
                        <Link href="/" className="hover:text-gray-900">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/products" className="hover:text-gray-900">Products</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900">{product.name}</span>
                    </nav>

                    <div className="flex flex-col md:flex-row gap-12">
                        {/* Image Section */}
<div className="w-full md:w-1/2">
    {/* Main Display Image */}
    <div className="rounded-lg overflow-hidden mb-6 shadow-md aspect-square bg-gray-50 flex items-center justify-center border border-gray-100">
        {currentImage ? (
            <img 
                src={currentImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-opacity duration-300"
            />
        ) : (
            <div className="text-gray-400 text-lg font-medium">No Image Available</div>
        )}
    </div>
    
    {/* Thumbnails Gallery */}
    {allImages.length > 1 && (
        <div className="relative group">
            <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide snap-x">
                {allImages.map((img, i) => (
                    <div 
                        key={i} 
                        onClick={() => setCurrentImage(img)}
                        className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden cursor-pointer border-2 transition-all snap-start ${
                            currentImage === img 
                            ? 'border-red-600 ring-2 ring-red-100' // Matches the red theme in your photo
                            : 'border-transparent opacity-70 hover:opacity-100 hover:border-gray-200'
                        }`}
                    >
                        <img 
                            src={img} 
                            alt={`View ${i+1}`} 
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>
            
            {/* Optional: Add visual indicators for the scroll if many images exist */}
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="bg-white/80 rounded-full p-1 shadow-md text-gray-400">〈</button>
            </div>
            <div className="absolute top-1/2 -right-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="bg-white/80 rounded-full p-1 shadow-md text-gray-400">〉</button>
            </div>
        </div>
    )}
</div>

                        {/* Details Section */}
                        <div className="w-full md:w-1/2">
                            <h1 className="text-4xl font-serif text-gray-900 mb-4">{product.name}</h1>
                            
                            <div className="flex items-center mb-6">
                                <div className="flex text-yellow-500">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="ml-2 text-gray-500">(2 customer reviews)</span>
                            </div>

                            <p className="text-2xl font-medium text-gray-900 mb-2">RM{parseFloat(product.price).toFixed(2)} MYR</p>
                            <p className="text-sm text-gray-500 mb-8">Shipping calculated at checkout.</p>

                            <div className="border-t border-b border-gray-200 py-6 mb-8">
                                {hasVariants && (
                                    <div className="mb-6">
                                        <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
                                        <div className="flex space-x-4">
                                            {product.variants.map((variant) => (
                                                <button
                                                    key={variant.id}
                                                    onClick={() => setSize(variant.name)}
                                                    className={`px-6 py-3 rounded-md text-sm font-medium border-2 transition-all ${
                                                        size === variant.name 
                                                        ? 'border-yellow-600 bg-yellow-50 text-yellow-800' 
                                                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                                    }`}
                                                >
                                                    {variant.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-sm font-medium text-gray-900 mb-3">Quantity</h3>
                                    <div className="flex items-center max-w-[150px] border border-gray-300 rounded-md">
                                        <button onClick={decrement} className="px-4 py-2 hover:bg-gray-100 text-gray-600">-</button>
                                        <input 
                                            type="text" 
                                            value={quantity} 
                                            readOnly 
                                            className="w-full text-center border-none focus:ring-0 p-2 text-gray-900 font-medium" 
                                        />
                                        <button onClick={increment} className="px-4 py-2 hover:bg-gray-100 text-gray-600">+</button>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handleAddToCart}
                                disabled={processing}
                                className={`w-full bg-red-700 hover:bg-red-800 text-white text-lg font-bold py-4 rounded-full shadow-lg transition duration-300 transform hover:-translate-y-1 mb-6 ${processing ? 'opacity-75 cursor-not-allowed' : ''}`}
                            >
                                {processing ? 'Adding...' : 'Add to cart'}
                            </button>

                            <div className="prose prose-sm max-w-none text-gray-600">
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
                                
                                {product.description ? (
                                    /* 1. This renders the HTML from Froala (the bullet points, bold text, etc.) */
                                    <div 
                                        className="rich-text-content"
                                        dangerouslySetInnerHTML={{ __html: product.description }} 
                                    />
                                ) : (
                                    /* 2. Fallback if description is empty */
                                    <>
                                        <p>
                                            Enjoy the best of both worlds with our signature {product.name}. 
                                            A harmonious blend of luxurious butter and classic cookie taste.
                                        </p>
                                        <ul className="list-disc pl-5 mt-4 space-y-1">
                                            <li>Net weight: 180g+-</li>
                                            <li>Keep in a dry place.</li>
                                        </ul>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

