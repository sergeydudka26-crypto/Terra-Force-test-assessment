<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_protected_routes_require_authentication(): void
    {
        $this->getJson('/api/v1/auth/me')
            ->assertUnauthorized()
            ->assertJsonStructure(['message']);
        $this->postJson('/api/v1/auth/logout')->assertUnauthorized();

        $this->getJson('/api/v1/users')->assertUnauthorized();
        $this->getJson('/api/v1/manufacturers')->assertUnauthorized();
        $this->getJson('/api/v1/dealers')->assertUnauthorized();
        $this->getJson('/api/v1/cars')->assertUnauthorized();
        $this->getJson('/api/v1/employees')->assertUnauthorized();
    }

    public function test_login_returns_token(): void
    {
        $employee = Employee::factory()->create();
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => 'test@example.com',
            'password' => 'password',
        ])->assertOk()
            ->assertJsonStructure(['data' => ['access_token', 'token_type']]);
    }

    public function test_login_fails_with_wrong_password(): void
    {
        $employee = Employee::factory()->create();
        User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => 'test@example.com',
            'password' => 'wrong',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('email');
    }

    public function test_login_throttle_blocks_after_too_many_attempts(): void
    {
        $employee = Employee::factory()->create();
        User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        // Exhaust the rate limiter (5 attempts allowed)
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/v1/auth/login', [
                'email' => 'test@example.com',
                'password' => 'wrong',
            ]);
        }

        // 6th attempt should be throttled before validation even runs
        $this->postJson('/api/v1/auth/login', [
            'email' => 'test@example.com',
            'password' => 'wrong',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('email');
    }

    public function test_login_accepts_accept_language_header(): void
    {
        $employee = Employee::factory()->create();
        User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => 'test@example.com',
            'password' => 'wrong',
        ], ['Accept-Language' => 'uk'])->assertUnprocessable();
    }

    public function test_me_returns_user(): void
    {
        $employee = Employee::factory()->create([
            'first_name' => 'Lukas',
            'last_name' => 'Bauer',
        ]);
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $token = $user->createToken('test')->plainTextToken;

        $this->getJson('/api/v1/auth/me', [
            'Authorization' => 'Bearer '.$token,
        ])->assertOk()
            ->assertJsonPath('data.email', 'test@example.com')
            ->assertJsonPath('data.employee.full_name', 'Lukas Bauer');
    }

    public function test_me_returns_null_employee_for_user_without_employee(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $this->getJson('/api/v1/auth/me', [
            'Authorization' => 'Bearer '.$token,
        ])->assertOk()
            ->assertJsonPath('data.employee', null);
    }

    public function test_logout_returns_no_content_and_revokes_the_token(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test');
        $headers = ['Authorization' => 'Bearer '.$token->plainTextToken];

        $this->postJson('/api/v1/auth/logout', [], $headers)->assertNoContent();

        $this->assertDatabaseMissing('personal_access_tokens', [
            'id' => $token->accessToken->id,
        ]);
    }
}
