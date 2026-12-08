<?php

namespace Database\Seeders;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $manufacturersData = [
            ['name' => 'Toyota', 'country' => 'Japan'],
            ['name' => 'BMW', 'country' => 'Germany'],
            ['name' => 'Tesla', 'country' => 'USA'],
            ['name' => 'Volkswagen', 'country' => 'Germany'],
            ['name' => 'Hyundai', 'country' => 'South Korea'],
        ];

        $manufacturers = collect($manufacturersData)->map(
            function ($data) {
                return Manufacturer::create($data);
            }
        );

        $dealersData = [
            ['name' => 'AutoHub Dnipro', 'city' => 'Dnipro', 'country' => 'Ukraine', 'employees_count' => 28],
            ['name' => 'Kyiv Motors Center', 'city' => 'Kyiv', 'country' => 'Ukraine', 'employees_count' => 64],
            ['name' => 'Bavaria West', 'city' => 'Munich', 'country' => 'Germany', 'employees_count' => 95],
            ['name' => 'Nordic EV Garage', 'city' => 'Oslo', 'country' => 'Norway', 'employees_count' => 19],
        ];

        $dealers = collect($dealersData)->map(
            function ($data) {
                return Dealer::create($data);
            }
        );

        $carsData = [
            [
                'model' => 'Corolla',
                'size' => 'sedan',
                'color' => 'white',
                'fuel' => 'hybrid',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Toyota')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'AutoHub Dnipro')?->id,
            ],
            [
                'model' => 'RAV4',
                'size' => 'suv',
                'color' => 'silver',
                'fuel' => 'hybrid',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Toyota')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Kyiv Motors Center')?->id,
            ],
            [
                'model' => '3 Series',
                'size' => 'sedan',
                'color' => 'black',
                'fuel' => 'petrol',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'BMW')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Bavaria West')?->id,
            ],
            [
                'model' => 'X5',
                'size' => 'suv',
                'color' => 'blue',
                'fuel' => 'diesel',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'BMW')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'AutoHub Dnipro')?->id,
            ],
            [
                'model' => 'Model 3',
                'size' => 'sedan',
                'color' => 'white',
                'fuel' => 'electric',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Tesla')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Nordic EV Garage')?->id,
            ],
            [
                'model' => 'Model Y',
                'size' => 'suv',
                'color' => 'red',
                'fuel' => 'electric',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Tesla')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Kyiv Motors Center')?->id,
            ],
            [
                'model' => 'Golf',
                'size' => 'hatchback',
                'color' => 'gray',
                'fuel' => 'petrol',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Volkswagen')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Bavaria West')?->id,
            ],
            [
                'model' => 'Tucson',
                'size' => 'suv',
                'color' => 'green',
                'fuel' => 'hybrid',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Hyundai')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'AutoHub Dnipro')?->id,
            ],
            [
                'model' => 'i30',
                'size' => 'hatchback',
                'color' => 'black',
                'fuel' => 'petrol',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'Hyundai')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Kyiv Motors Center')?->id,
            ],
            [
                'model' => 'X3',
                'size' => 'suv',
                'color' => 'white',
                'fuel' => 'diesel',
                'manufacturer_id' => $manufacturers->firstWhere('name', 'BMW')?->id,
                'dealer_id' => $dealers->firstWhere('name', 'Nordic EV Garage')?->id,
            ],
        ];

        foreach ($carsData as $carInfo) {
            if (!$carInfo['manufacturer_id'] || !$carInfo['dealer_id']) {
                throw new \RuntimeException("Missing manufacturer_id or dealer_id for car: {$carInfo['model']}");
            }

            $car = Car::create($carInfo);

            Dealer::find($car->dealer_id)
                ?->manufacturers()
                ->syncWithoutDetaching([$car->manufacturer_id]);
        }
    }
}
