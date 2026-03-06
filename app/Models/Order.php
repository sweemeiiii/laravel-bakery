<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'user_id',
        'order_number',
        'subtotal',
        'delivery_fee',
        'total',
        'payment_status',
        'order_status',
        'delivery_date',
        'discount_code',
        'discount_amount',
        'shipping_details',
    ];

    protected $casts = [
        'shipping_details' => 'array',
        'delivery_date' => 'date',
    ];

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}


