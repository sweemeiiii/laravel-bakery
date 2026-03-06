import React from 'react';
import { Link } from '@inertiajs/react';

export default function ProductCard({ product, onChooseOptions }) {
    return (
        <div className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300'>
            <Link href={route('products.show', product.id)}>
                <div className='relative h-64 overflow-hidden'>
                    <img 
                        src={product.image_url || '/images/pineappleball.jpeg'} 
                        alt={product.name} 
                        className='w-full h-full object-cover transform hover:scale-105 transition-transform duration-500'
                    />
                    {product.stock <= 0 && (
                        <div className='absolute top-2 left-2 bg-white px-2 py-1 text-xs font-bold uppercase tracking-wider text-gray-800 shadow-sm'>
                            Sold out
                        </div>
                    )}
                </div>
            </Link>
            
            <div className='p-6 text-center'>
                <h3 className='text-lg font-serif text-gray-900 mb-2 hover:text-yellow-600 transition-colors'>
                    <Link href={route('products.show', product.id)}>{product.name}</Link>
                </h3>
                
                <p className='text-gray-700 font-medium mb-4'>
                    From RM{parseFloat(product.price).toFixed(2)} MYR
                </p>
                
                <button 
                    onClick={() => onChooseOptions(product)}
                    className='w-full border border-gray-800 text-gray-800 py-2 px-4 rounded-full uppercase text-sm font-semibold hover:bg-gray-800 hover:text-white transition-colors duration-300'
                >
                    Choose options
                </button>
            </div>
        </div>
    );
}
