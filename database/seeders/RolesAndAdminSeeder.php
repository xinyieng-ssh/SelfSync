<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RolesAndAdminSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create roles if they don’t exist
        Role::firstOrCreate(['name' => 'admin']);
        Role::firstOrCreate(['name' => 'librarian']);
        Role::firstOrCreate(['name' => 'student']);

        // Create a default admin user if not exists
        $admin = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('password'),
            ]
        );

        // Assign admin role
        $admin->assignRole('admin');
    }
}
