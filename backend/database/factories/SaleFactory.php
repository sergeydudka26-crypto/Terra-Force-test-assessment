<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Employee;
use App\Models\Sale;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Sale>
 */
class SaleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'car_id' => Car::factory(),
            'dealer_id' => Dealer::factory(),
            'employee_id' => Employee::factory(),
            'list_price' => $this->faker->randomFloat(2, 20000, 50000),
            'sold_price' => $this->faker->randomFloat(2, 18000, 48000),
            'sold_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
