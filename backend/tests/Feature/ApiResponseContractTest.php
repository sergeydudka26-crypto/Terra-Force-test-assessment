<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiResponseContractTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_paginated_resource_endpoints_use_the_standard_envelope(): void
    {
        $user = User::factory()->create();
        $headers = ['Authorization' => 'Bearer '.$user->createToken('contract-test')->plainTextToken];

        foreach ([
            '/api/v1/users',
            '/api/v1/cars',
            '/api/v1/dealers',
            '/api/v1/employees',
            '/api/v1/manufacturers',
            '/api/v1/sales',
            '/api/v1/translates',
        ] as $endpoint) {
            $this->getJson($endpoint, $headers)
                ->assertOk()
                ->assertJsonStructure([
                    'data' => [],
                    'links' => ['first', 'last', 'prev', 'next'],
                    'meta' => ['current_page', 'last_page', 'per_page', 'total'],
                ]);
        }
    }

    public function test_validation_errors_use_the_standard_error_shape(): void
    {
        $user = User::factory()->create();
        $headers = ['Authorization' => 'Bearer '.$user->createToken('contract-test')->plainTextToken];

        $this->getJson('/api/v1/users?filter[unknown]=value', $headers)
            ->assertUnprocessable()
            ->assertJsonStructure(['message', 'errors']);
    }

    public function test_missing_resource_uses_the_standard_error_shape(): void
    {
        $user = User::factory()->create();
        $headers = ['Authorization' => 'Bearer '.$user->createToken('contract-test')->plainTextToken];

        $this->getJson('/api/v1/users/99999', $headers)
            ->assertNotFound()
            ->assertJsonStructure(['message']);
    }
}
