<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Translate>
 */
class TranslateFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'alias' => $this->faker->unique()->word(),
            'service' => Service::Common,
            'english' => $this->faker->sentence(),
            'ukrainian' => $this->faker->sentence(),
            'spain' => $this->faker->sentence(),
            'french' => $this->faker->sentence(),
            'german' => $this->faker->sentence(),
        ];
    }
}
