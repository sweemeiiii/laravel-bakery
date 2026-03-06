<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Database\Seeders\CategorySeeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // Create Admin User
        User::firstOrCreate([
            'email' => 'chloelaw1013@gmail.com',
        ], [
            'name' => 'Admin User',
            'password' => bcrypt('password'), // Use a strong password in production
            'is_admin' => true,
        ]);

        $this->call(CategorySeeder::class);
    }
}
