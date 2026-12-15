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
        $this->getJson('/api/v1/auth/me')->assertUnauthorized();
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
            ->assertJsonStructure(['access_token', 'token_type']);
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
        ])->assertUnprocessable();
    }

    // public function test_logout_invalidates_token(): void
    // {
    //     $employee = Employee::factory()->create();
    //     $user = User::create([
    //         'name' => 'Test User',
    //         'email' => 'test@example.com',
    //         'password' => Hash::make('password'),
    //         'employee_id' => $employee->id,
    //     ]);

    //     $token = $user->createToken('test')->plainTextToken;

    //     $this->postJson('/api/v1/auth/logout', [], [
    //         'Authorization' => 'Bearer '.$token,
    //     ])->assertOk();

    //     $this->getJson('/api/v1/auth/me', [
    //         'Authorization' => 'Bearer '.$token,
    //     ])->assertUnauthorized();
    // }

    public function test_me_returns_user(): void
    {
        $employee = Employee::factory()->create();
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $token = $user->createToken('test')->plainTextToken;

        $this->getJson('/api/v1/auth/me', [
            'Authorization' => 'Bearer ' . $token,
        ])->assertOk()
            ->assertJsonPath('email', 'test@example.com');
    }
}
