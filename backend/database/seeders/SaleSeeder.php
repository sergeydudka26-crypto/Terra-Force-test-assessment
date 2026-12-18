<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CarStatus;
use App\Models\Car;
use App\Models\Employee;
use App\Models\Sale;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class SaleSeeder extends Seeder
{
    public function run(): void
    {
        $soldCars = [199, 134, 21, 74, 182, 28, 56, 59, 17, 64, 66, 51, 78, 76, 174, 80, 124, 101, 183, 128, 68, 70, 112, 141, 104, 12, 144, 42];
        $reservedCars = [3, 7, 148, 47, 143, 169, 138, 171, 13, 1];
        $inTransitCars = [120, 141, 75, 160, 2];

        foreach ($soldCars as $id) {
            $car = Car::find($id);
            if ($car) {
                $car->update(['status' => CarStatus::Sold]);

                // Get employee from the same dealer
                $employee = Employee::where('dealer_id', $car->dealer_id)->inRandomOrder()->first();

                Sale::create([
                    'car_id' => $car->id,
                    'dealer_id' => $car->dealer_id,
                    'employee_id' => $employee ? $employee->id : 1,
                    'list_price' => $car->price,
                    'sold_price' => $car->price * 0.95,
                    'sold_at' => Carbon::now()->subDays(rand(1, 30)),
                ]);
            }
        }

        foreach ($reservedCars as $id) {
            $car = Car::find($id);
            if ($car) {
                $car->update(['status' => CarStatus::Reserved]);
            }
        }

        foreach ($inTransitCars as $id) {
            $car = Car::find($id);
            if ($car) {
                $car->update(['status' => CarStatus::InTransit]);
            }
        }
    }
}
