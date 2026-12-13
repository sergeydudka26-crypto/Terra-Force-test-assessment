<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Dealer;
use App\Models\Manufacturer;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class DealerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 120; $i++) {
            $dealer = Dealer::create([
                'name' => $faker->company.' Dealer',
                'city' => $faker->city,
                'country' => $faker->country,
            ]);

            $manufacturers = Manufacturer::query()->inRandomOrder()->limit(3)->pluck('id');
            $dealer->manufacturers()->sync($manufacturers);
        }
    }
}
