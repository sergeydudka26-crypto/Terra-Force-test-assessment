<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Manufacturer;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class ManufacturerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        $brands = ['Ford', 'Maserati', 'Honda', 'Nissan', 'Toyota', 'BMW', 'Tesla', 'Volkswagen', 'Hyundai'];

        foreach ($brands as $brand) {
            Manufacturer::create(['name' => $brand, 'country' => $faker->country]);
        }

        for ($i = 0; $i < 40; $i++) {
            Manufacturer::create([
                'name' => $faker->company,
                'country' => $faker->country,
            ]);
        }
    }
}
