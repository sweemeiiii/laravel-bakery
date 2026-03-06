import React from 'react';
import MainLayout from '../Layouts/MainLayout';
import ProductCard from '../Components/ProductCard';
import { Head, Link } from '@inertiajs/react';

export default function Home({ products }) {
    const addToCart = (productId, quantity) => {
        console.log('Add to cart', productId, quantity);
        // Later we'll call CartController API here
    };

    return (
        <MainLayout>
            <Head title="Home" />
            
            {/* Hero Section */}
            <div className="relative w-full h-[600px] bg-cover bg-center" style={{ backgroundImage: "url('/images/allpineapple.jpeg')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center px-4">
                    <img 
                        src="/images/logo.jpeg" 
                        alt="Bakery Logo" 
                        className="w-32 h-32 rounded-full mb-6 border-4 border-white shadow-lg object-cover" 
                    />
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-md">
                        Welcome to Third Day Bakery
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-2xl drop-shadow-sm font-light">
                        Experience the taste of home-baked goodness with our premium selection of pastries and cakes.
                    </p>
                    <Link 
                        href="/products" 
                        className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg transform hover:scale-105"
                    >
                        Explore Our Menu
                    </Link>
                </div>
            </div>

            {/* About Us Section */}
            <div className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">About Us</h2>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto mb-10 rounded-full"></div>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                        At Third Day Bakery, we believe in the magic of traditional baking. Founded with a passion for quality and authentic flavors, 
                        our bakery brings you the finest selection of treats made from premium ingredients. Every pastry tells a story of dedication and love for the craft.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Our journey began in a small kitchen with big dreams. Today, we are proud to serve our community with fresh, 
                        handmade delights that bring smiles to faces. From our signature Pineapple Balls to our classic cakes, 
                        we ensure that every bite is a moment of pure joy.
                    </p>
                </div>
            </div>

            {/* Best Seller Section */}
            <div className="py-20 bg-yellow-50">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Best Seller</h2>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 bg-white rounded-3xl shadow-2xl overflow-hidden p-8 md:p-12">
                        <div className="w-full md:w-1/2">
                            <div className="relative group overflow-hidden rounded-xl shadow-lg">
                                <img 
                                    src="/images/pineappleball.jpeg" 
                                    alt="Signature Pineapple Ball" 
                                    className="w-full h-[400px] object-cover transform group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition duration-500"></div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 space-y-6">
                            <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                                Customer Favorite
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 leading-tight">
                                Signature Pineapple Balls
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Our legendary Pineapple Balls are the talk of the town! Made with our secret recipe buttery pastry that melts in your mouth, 
                                filled with generous handmade pineapple jam that strikes the perfect balance between sweet and tangy.
                            </p>
                            <ul className="space-y-3 text-gray-700 mt-4">
                                <li className="flex items-center">
                                    <svg className="w-6 h-6 text-yellow-500 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    Premium French-style churned butter (Labelle Butter)
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-6 h-6 text-yellow-500 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    Homemade Pineapple Puree
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-6 h-6 text-yellow-500 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    No Preservatives, 100% Natural Ingredients
                                </li>
                            </ul>
                            <div className="pt-6">
                                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full font-bold transition shadow-lg w-full md:w-auto transform hover:-translate-y-1">
                                    Order Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Existing Products Section */}
            <div id="products" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Best Seller</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products && products.length > 0 ? (
                            products.map((product) => (
                                <ProductCard key={product.id} product={product} addToCart={addToCart} />
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center text-center space-y-6">
                                <p className="text-gray-500 text-lg">
                                    Our chefs are busy baking! Products will appear here soon.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">More Information</h2>
            <div className="flex flex-col md:flex-row gap-8 justify-center w-full">
                <div className="p-4 bg-white rounded-xl shadow-md border border-gray-100 flex flex-col items-center">
                    <p className="text-sm text-gray-400 mb-2 uppercase tracking-wide font-semibold">Follow us on Instagram</p>
                    <div className="flex items-center justify-center gap-6">
                        <img 
                            src="/images/qr-ig.png" 
                            alt="Instagram QR Code" 
                            className="w-48 h-48 object-contain"
                        />
                        <a href="https://www.instagram.com/thirddaybake/" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700 transition-transform transform hover:scale-110" aria-label="Follow us on Instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </a>
                    </div>
                </div>
                <div className="p-4 bg-white rounded-xl shadow-md border border-gray-100 flex flex-col items-center">
                    <p className="text-sm text-gray-400 mb-2 uppercase tracking-wide font-semibold">DM us on Whatsapp</p>
                    <div className="flex items-center justify-center gap-6">
                        <img 
                            src="/images/qr-wa.png" 
                            alt="WhatsApp QR Code" 
                            className="w-48 h-48 object-contain"
                        />
                        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-600 transition-transform transform hover:scale-110" aria-label="Chat on WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
