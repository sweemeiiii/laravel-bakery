<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class ProductImage extends Model
{
    protected $fillable = ['product_id', 'image_path'];
    
    protected $appends = ['image_url'];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
    
    public function getImageUrlAttribute()
    {
        if (!$this->image_path) {
            return null;
        }

        $path = $this->image_path;
        if (strpos($path, '/storage/') === 0) {
             $path = substr($path, 9);
        }

        return Storage::url($path);
    }
}