<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DiscountCode;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DiscountCodeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/DiscountCodes/Index', [
            'discountCodes' => DiscountCode::all()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/DiscountCodes/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|unique:discount_codes,code',
            'type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric|min:0',
            'quantity' => 'required|integer|min:0',
            'valid_from' => 'nullable|date',
            'valid_until' => 'nullable|date|after_or_equal:valid_from',
        ]);

        DiscountCode::create($validated);

        return redirect()->route('admin.discount-codes.index')->with('success', 'Discount code created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(DiscountCode $discountCode)
    {
        return Inertia::render('Admin/DiscountCodes/Edit', [
            'discountCode' => $discountCode
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, DiscountCode $discountCode)
    {
        $validated = $request->validate([
            'code' => 'required|string|unique:discount_codes,code,' . $discountCode->id,
            'type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric|min:0',
            'quantity' => 'required|integer|min:0',
            'valid_from' => 'nullable|date',
            'valid_until' => 'nullable|date|after_or_equal:valid_from',
        ]);

        $discountCode->update($validated);

        return redirect()->route('admin.discount-codes.index')->with('success', 'Discount code updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(DiscountCode $discountCode)
    {
        $discountCode->delete();

        return redirect()->route('admin.discount-codes.index')->with('success', 'Discount code deleted successfully.');
    }
}
