import React, { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import ProductCard from '../Components/ProductCard';
import ProductModal from '../Components/ProductModal';
import { Head } from '@inertiajs/react';

export default function Products({ products = [], categories = [] }) {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const openModal = (product) => {
        setSelectedProduct(product);
    };

    const closeModal = () => {
        setSelectedProduct(null);
    };

    const filteredProducts = selectedCategory 
        ? products.filter(product => product.category_id === selectedCategory) 
        : products;

    return (
        <MainLayout>
            <Head title='Products' />
            
            <div className='py-12 bg-gray-50 min-h-screen'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-12'>
                        <h1 className='text-3xl font-extrabold text-gray-900 sm:text-4xl'>
                            Our Products
                        </h1>
                        <p className='mt-4 text-xl text-gray-500'>
                            Freshly baked with love and premium ingredients.
                        </p>
                    </div>

                    {/* Category Tabs */}
                    <div className='flex justify-center flex-wrap gap-2 mb-8 overflow-x-auto pb-2'>
                        <button
                            onClick={() => setSelectedCategory(null)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                                selectedCategory === null 
                                ? 'bg-amber-500 border-amber-500 text-white shadow-md' 
                                : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-600'
                            }`}
                        >
                            All Products
                        </button>
                        {/* Debugging: Render categories directly to see if data arrives */}
                        {categories.length > 0 ? (
                            categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.id)}
                                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border whitespace-nowrap ${
                                        selectedCategory === category.id 
                                        ? 'bg-amber-500 border-amber-500 text-white shadow-md' 
                                        : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-600'
                                    }`}
                                >
                                    {category.name}
                                </button>
                            ))
                        ) : (
                            <span className="hidden">No Categories Loaded</span>
                        )}
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <ProductCard 
                                    key={product.id} 
                                    product={product} 
                                    onChooseOptions={openModal}
                                />
                            ))
                        ) : (
                            <div className='col-span-full py-20 text-center bg-white rounded-lg border border-dashed border-gray-300'>
                                <p className='text-lg text-gray-500'>No products found in this category.</p>
                                {/* <button 
                                    onClick={() => setSelectedCategory(null)}
                                    className='mt-2 text-amber-600 hover:text-amber-700 font-medium underline'
                                >
                                    View all products
                                </button> */}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal for Quick View */}
            {selectedProduct && (
                <ProductModal product={selectedProduct} onClose={closeModal} />
            )}
        </MainLayout>
    );
}
