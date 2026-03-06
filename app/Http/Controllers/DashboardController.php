<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        if ($user->is_admin) {
            // Admin Logic
            $today = Carbon::today();
            $startOfWeek = Carbon::now()->startOfWeek();
            $startOfMonth = Carbon::now()->startOfMonth();

            $stats = [
                'today' => [
                    'count' => Order::whereDate('created_at', $today)->count(),
                    'revenue' => Order::whereDate('created_at', $today)->sum('total'),
                ],
                'week' => [
                    'count' => Order::where('created_at', '>=', $startOfWeek)->count(),
                    'revenue' => Order::where('created_at', '>=', $startOfWeek)->sum('total'),
                ],
                'month' => [
                    'count' => Order::where('created_at', '>=', $startOfMonth)->count(),
                    'revenue' => Order::where('created_at', '>=', $startOfMonth)->sum('total'),
                ],
            ];

            $recentOrders = Order::with('user')
                ->latest()
                ->take(10)
                ->get()
                ->map(function ($order) {
                    return [
                        'id' => $order->id,
                        'order_number' => $order->order_number,
                        'customer' => $order->shipping_details['firstName'] . ' ' . $order->shipping_details['lastName'], // Or user name if available
                        'total' => $order->total,
                        'status' => $order->order_status,
                        'date' => $order->created_at->toDateTimeString(),
                        'items_count' => $order->items()->count(),
                    ];
                });

            return Inertia::render('Admin/Dashboard', [
                'stats' => $stats,
                'orders' => $recentOrders,
            ]);
        } else {
            // User Logic (My Orders)
            $orders = Order::where('user_id', $user->id)
                ->latest()
                ->get();
                
            return Inertia::render('Dashboard', [
                'orders' => $orders,
            ]);
        }
    }
}
