import React from 'react';
import { Link, Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

export default function AuthSelection() {
    return (
        <MainLayout>
            <Head title="Login or Register" />
            
            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg text-center">
                    <div>
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                            Welcome Back!
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Please choose an option to continue
                        </p>
                    </div>
                    
                    <div className="mt-8 space-y-4">
                        <Link
                            href={route('login')}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
                        >
                            Log In
                        </Link>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">
                                    New here?
                                </span>
                            </div>
                        </div>

                        <Link
                            href={route('register')}
                            className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
                        >
                            Create an Account
                        </Link>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
