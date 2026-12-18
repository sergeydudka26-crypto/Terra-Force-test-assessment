<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            ManufacturerSeeder::class,
            DealerSeeder::class,
            EmployeeSeeder::class,
            UserSeeder::class,
            CarSeeder::class,
            SaleSeeder::class,
            TranslateSeeder::class,
        ]);
    }
}
