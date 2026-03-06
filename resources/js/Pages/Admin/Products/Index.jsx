import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Index({ auth, products }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            destroy(route('admin.products.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Admin Products</h2>}
        >
            <Head title="Products" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-medium">Product List</h3>
                                <Link
                                    href={route('admin.products.create')}
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                >
                                    Add New Product
                                </Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full bg-white border border-gray-200">
                                    <thead>
                                        <tr>
                                            <th className="py-2 px-4 border-b">Image</th>
                                            <th className="py-2 px-4 border-b">Name</th>
                                            <th className="py-2 px-4 border-b">Price</th>
                                            <th className="py-2 px-4 border-b">Stock</th>
                                            <th className="py-2 px-4 border-b">Category</th>
                                            <th className="py-2 px-4 border-b">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((product) => (
                                            <tr key={product.id} className="text-center">
                                                <td className="py-2 px-4 border-b">
                                                    {product.image_url ? (
                                                        <img src={product.image_url} alt={product.name} className="h-12 w-12 object-cover mx-auto" />
                                                    ) : (
                                                        <span className="text-gray-400">No Image</span>
                                                    )}
                                                </td>
                                                <td className="py-2 px-4 border-b">{product.name}</td>
                                                <td className="py-2 px-4 border-b">RM{parseFloat(product.price).toFixed(2)}</td>
                                                <td className="py-2 px-4 border-b">{product.stock}</td>
                                                <td className="py-2 px-4 border-b">{product.category ? product.category.name : '-'}</td>
                                                <td className="py-2 px-4 border-b space-x-2">
                                                    <Link
                                                        href={route('admin.products.edit', product.id)}
                                                        className="text-black-600 hover:text-black-900"
                                                    >
                                                        <i className="fi fi-sr-pencil"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(product.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        <i className="fi fi-sr-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {products.length === 0 && (
                                            <tr>
                                                <td colSpan="6" className="py-4 text-center text-gray-500">
                                                    No products found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
