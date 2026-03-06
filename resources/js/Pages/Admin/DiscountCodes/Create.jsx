import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        code: '',
        type: 'fixed',
        value: '',
        quantity: '',
        valid_from: '',
        valid_until: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.discount-codes.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Create Discount Code</h2>}
        >
            <Head title="Create Discount Code" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                             <div className="flex justify-end mb-4">
                                <Link
                                    href={route('admin.discount-codes.index')}
                                    className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                                >
                                    Back to List
                                </Link>
                            </div>

                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <label htmlFor="code" className="block text-sm font-medium text-gray-700">Code</label>
                                    <input
                                        id="code"
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.code}
                                        onChange={(e) => setData('code', e.target.value)}
                                        required
                                    />
                                    {errors.code && <div className="text-red-500 text-xs mt-1">{errors.code}</div>}
                                </div>

                                <div>
                                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Type</label>
                                    <select
                                        id="type"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.type}
                                        onChange={(e) => setData('type', e.target.value)}
                                        required
                                    >
                                        <option value="fixed">Fixed Amount</option>
                                        <option value="percentage">Percentage</option>
                                    </select>
                                    {errors.type && <div className="text-red-500 text-xs mt-1">{errors.type}</div>}
                                </div>

                                <div>
                                    <label htmlFor="value" className="block text-sm font-medium text-gray-700">Value</label>
                                    <input
                                        id="value"
                                        type="number"
                                        step="0.01"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.value}
                                        onChange={(e) => setData('value', e.target.value)}
                                        required
                                    />
                                    {errors.value && <div className="text-red-500 text-xs mt-1">{errors.value}</div>}
                                </div>

                                <div>
                                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
                                    <input
                                        id="quantity"
                                        type="number"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.quantity}
                                        onChange={(e) => setData('quantity', e.target.value)}
                                        required
                                    />
                                    {errors.quantity && <div className="text-red-500 text-xs mt-1">{errors.quantity}</div>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="valid_from" className="block text-sm font-medium text-gray-700">Valid From</label>
                                        <input
                                            id="valid_from"
                                            type="datetime-local"
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            value={data.valid_from}
                                            onChange={(e) => setData('valid_from', e.target.value)}
                                        />
                                        {errors.valid_from && <div className="text-red-500 text-xs mt-1">{errors.valid_from}</div>}
                                    </div>

                                    <div>
                                        <label htmlFor="valid_until" className="block text-sm font-medium text-gray-700">Valid Until</label>
                                        <input
                                            id="valid_until"
                                            type="datetime-local"
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            value={data.valid_until}
                                            onChange={(e) => setData('valid_until', e.target.value)}
                                        />
                                        {errors.valid_until && <div className="text-red-500 text-xs mt-1">{errors.valid_until}</div>}
                                    </div>
                                </div>

                                <div className="flex items-center justify-end">
                                    <button
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-150 ease-in-out"
                                        type="submit"
                                        disabled={processing}
                                    >
                                        Create Discount Code
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
