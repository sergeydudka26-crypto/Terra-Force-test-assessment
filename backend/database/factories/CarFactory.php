<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Car>
 */
class CarFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'manufacturer_id' => Manufacturer::factory(),
            'dealer_id' => Dealer::factory(),
            'model' => $this->faker->word(),
            'color' => $this->faker->safeColorName(),
            'vin' => $this->faker->unique()->bothify('#################'),
            'engine_volume' => $this->faker->numberBetween(1000, 5000),
            'status' => 'in_stock',
            'transmission' => 'automatic',
            'drive_type' => 'awd',
            'fuel_type' => 'petrol',
            'body_type' => 'sedan',
            'trim_level' => 'base',
            'condition' => 'new',
            'year' => 2025,
            'price' => 30000,
        ];
    }
}
