<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Product;

class HomeController extends Controller
{
    public function index()
    {
        $products = Product::where('is_active', true)
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Home', [
            'products' => $products
        ]);
    }
}
