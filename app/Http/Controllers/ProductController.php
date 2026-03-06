<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::where('is_active', true)->with(['category', 'variants'])->get();
        // Return active categories, ordered by name
        $categories = Category::orderBy('name')->get();

        return Inertia::render('Products', [
            'products' => $products,
            'categories' => $categories
        ]);
    }

    public function show($id)
    {
        $product = Product::with(['images', 'variants'])->findOrFail($id);

        return Inertia::render('ProductDetails', [
            'product' => $product
        ]);
    }
}
