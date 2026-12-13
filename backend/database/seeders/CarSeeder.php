<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        $manufacturers = Manufacturer::all();
        $dealers = Dealer::all();

        for ($i = 0; $i < 200; $i++) {
            $dealer = $dealers->random();
            $manufacturerIds = $dealer->manufacturers()->pluck('manufacturers.id');
            $manufacturer = $manufacturerIds->isNotEmpty()
                ? Manufacturer::findOrFail($manufacturerIds->random())
                : $manufacturers->random();

            Car::create([
                'model' => $faker->word.' '.$faker->numberBetween(100, 999),
                'size' => $faker->randomElement(['sedan', 'suv', 'hatchback']),
                'color' => $faker->safeColorName,
                'fuel' => $faker->randomElement(['petrol', 'diesel', 'electric', 'hybrid']),
                'manufacturer_id' => $manufacturer->id,
                'dealer_id' => $dealer->id,
            ]);
        }
    }
}
