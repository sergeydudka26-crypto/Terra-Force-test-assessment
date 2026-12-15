<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cars = require __DIR__.'/data/CarData.php';
        $manufacturers = Manufacturer::all();
        $dealers = Dealer::all();

        foreach ($cars as $carData) {
            $dealer = $dealers->random();
            $manufacturerIds = $dealer->manufacturers()->pluck('manufacturers.id');
            $manufacturer = $manufacturerIds->isNotEmpty()
                ? Manufacturer::findOrFail($manufacturerIds->random())
                : $manufacturers->random();

            $carData['manufacturer_id'] = $manufacturer->id;
            $carData['dealer_id'] = $dealer->id;

            Car::create($carData);
        }
    }
}
