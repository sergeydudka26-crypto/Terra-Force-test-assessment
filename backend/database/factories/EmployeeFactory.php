<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\EmployeeStatus;
use App\Models\Dealer;
use App\Models\Employee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Employee>
 */
class EmployeeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'first_name' => $this->faker->firstName(),
            'last_name' => $this->faker->lastName(),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'status' => EmployeeStatus::Active,
            'salary' => $this->faker->randomFloat(2, 30000, 100000),
            'dealer_id' => Dealer::factory(),
            'position' => $this->faker->jobTitle(),
            'hire_date' => $this->faker->date(),
            'department' => $this->faker->word(),
        ];
    }
}
