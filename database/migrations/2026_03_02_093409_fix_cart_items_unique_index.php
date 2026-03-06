<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            // Drop foreign keys first to avoid constraint errors
            $table->dropForeign(['cart_id']);
            $table->dropForeign(['product_id']);
            
            // Drop the unique index
            $table->dropUnique(['cart_id', 'product_id']);

            // Re-add foreign keys
            $table->foreign('cart_id')->references('id')->on('carts')->cascadeOnDelete();
            $table->foreign('product_id')->references('id')->on('products')->cascadeOnDelete();
            
            // Add new unique index with variant_id
            $table->unique(['cart_id', 'product_id', 'variant_id']);
        });
    }

    public function down(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            $table->dropForeign(['cart_id']);
            $table->dropForeign(['product_id']);
            
            $table->dropUnique(['cart_id', 'product_id', 'variant_id']);

            $table->foreign('cart_id')->references('id')->on('carts')->cascadeOnDelete();
            $table->foreign('product_id')->references('id')->on('products')->cascadeOnDelete();
            
            $table->unique(['cart_id', 'product_id']);
        });
    }
};
