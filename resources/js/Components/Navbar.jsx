import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { auth } = usePage().props;

    return (
        <nav className="bg-white shadow-md py-4 px-6 flex items-center sticky top-0 z-50">
            {/* Left: Logo */}
            <div className="flex-1">
                <Link href="/" className="text-2xl font-bold text-yellow-600">ThirdDayBakery</Link>
            </div>

            {/* Center: Navigation Links */}
            <ul className="flex space-x-8 text-gray-700 font-medium items-center justify-center">
                <li><Link href="/" className="hover:text-yellow-600">Home</Link></li>
                <li><Link href="/products" className="hover:text-yellow-600">Products</Link></li>
                <li><Link href="/cart" className="hover:text-yellow-600">Cart</Link></li>
            </ul>

            {/* Right: Auth/User Actions */}
            <ul className="flex-1 flex justify-end space-x-6 text-gray-700 font-medium items-center">
                {auth.user ? (
                    <>
                        <li>
                            <Link href={route('dashboard')} className="hover:text-yellow-600 flex items-center gap-2">
                                <i className="fi fi-rr-user"></i>
                            </Link>
                        </li>
                        <li>
                            <Link 
                                href={route('logout')} 
                                method="post" 
                                as="button"
                                className="hover:text-red-600 text-red-500 text-sm"
                            >
                                <i className="fi fi-rr-sign-out-alt text-lg"></i>
                            </Link>
                        </li>
                    </>
                ) : (
                    <li>
                        <Link 
                            href={route('auth-selection')} 
                            className="text-gray-700 hover:text-yellow-600 transition-colors"
                            title="Login or Register"
                        >
                            <i className="fi fi-rr-user text-2xl"></i>
                        </Link>
                    </li>
                )}
            </ul>
        </nav>
    );
}