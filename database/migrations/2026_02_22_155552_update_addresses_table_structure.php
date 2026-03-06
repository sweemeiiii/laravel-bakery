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
        Schema::table('addresses', function (Blueprint $table) {
            // Remove the single 'name' column if it exists or use it as first_name? 
            // Since the table is fresh from this session, I'll drop 'name' and add 'first_name', 'last_name', 'company'.
            $table->dropColumn('name'); 
            $table->dropColumn('label'); // Not in screenshot

            $table->string('first_name')->after('user_id');
            $table->string('last_name')->after('first_name');
            $table->string('company')->nullable()->after('last_name');
            
            // Rename columns to match screenshot labels if needed, but existing ones work.
            // Address -> address_line_1
            // Apartment -> address_line_2
            // Postcode -> postal_code
            // City -> city
            // State -> state
            // Country -> country
            // Phone -> phone (keep existing)
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('addresses', function (Blueprint $table) {
            $table->string('name')->nullable();
            $table->string('label')->nullable();
            $table->dropColumn(['first_name', 'last_name', 'company']);
        });
    }
};
