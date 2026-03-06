import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, stats, orders }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Admin Dashboard</h2>}
        >
            <Head title="Admin Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {/* Daily Stats */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-blue-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Today's Orders</h3>
                            <div className="mt-2 flex items-baseline">
                                <span className="text-3xl font-bold text-gray-900">{stats.today.count}</span>
                                <span className="ml-2 text-sm text-gray-500">orders</span>
                            </div>
                            <div className="mt-1 text-lg font-semibold text-green-600">
                                RM {parseFloat(stats.today.revenue).toFixed(2)}
                            </div>
                        </div>

                        {/* Weekly Stats */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-yellow-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">This Week</h3>
                            <div className="mt-2 flex items-baseline">
                                <span className="text-3xl font-bold text-gray-900">{stats.week.count}</span>
                                <span className="ml-2 text-sm text-gray-500">orders</span>
                            </div>
                             <div className="mt-1 text-lg font-semibold text-green-600">
                                RM {parseFloat(stats.week.revenue).toFixed(2)}
                            </div>
                        </div>

                        {/* Monthly Stats */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-green-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">This Month</h3>
                            <div className="mt-2 flex items-baseline">
                                <span className="text-3xl font-bold text-gray-900">{stats.month.count}</span>
                                <span className="ml-2 text-sm text-gray-500">orders</span>
                            </div>
                             <div className="mt-1 text-lg font-semibold text-green-600">
                                RM {parseFloat(stats.month.revenue).toFixed(2)}
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders Table */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full leading-normal">
                                    <thead>
                                        <tr>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                Order ID
                                            </th>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                Customer
                                            </th>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                Total
                                            </th>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                Date
                                            </th>
                                             <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                                Items
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map((order) => (
                                            <tr key={order.id}>
                                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                                    <p className="text-gray-900 whitespace-no-wrap font-mono">{order.order_number}</p>
                                                </td>
                                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                                    <p className="text-gray-900 whitespace-no-wrap">{order.customer}</p>
                                                </td>
                                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                                    <p className="text-gray-900 whitespace-no-wrap">RM {order.total}</p>
                                                </td>
                                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                                    <span className={`relative inline-block px-3 py-1 font-semibold leading-tight 
                                                        ${order.status === 'completed' ? 'text-green-900' : 
                                                          order.status === 'processing' ? 'text-blue-900' : 'text-orange-900'}`}>
                                                        <span aria-hidden className={`absolute inset-0 opacity-50 rounded-full 
                                                            ${order.status === 'completed' ? 'bg-green-200' : 
                                                              order.status === 'processing' ? 'bg-blue-200' : 'bg-orange-200'}`}></span>
                                                        <span className="relative capitalize">{order.status}</span>
                                                    </span>
                                                </td>
                                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                                    <p className="text-gray-900 whitespace-no-wrap">
                                                        {new Date(order.date).toLocaleDateString()}
                                                    </p>
                                                </td>
                                                 <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                                    <p className="text-gray-900 whitespace-no-wrap">{order.items_count}</p>
                                                </td>
                                            </tr>
                                        ))}
                                        {orders.length === 0 && (
                                            <tr>
                                                <td colSpan="6" className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center">
                                                    No orders found.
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
