<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserApiTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    private string $token;

    protected function setUp(): void
    {
        parent::setUp();
        $employee = Employee::factory()->create();
        $this->admin = User::create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);
        $this->token = $this->admin->createToken('test')->plainTextToken;
    }

    public function test_users_crud(): void
    {
        $employee = Employee::factory()->create();

        // Create
        $this->postJson('/api/v1/users', [
            'name' => 'Test User',
            'email' => 'user@example.com',
            'password' => 'password',
            'employee_id' => $employee->id,
        ], ['Authorization' => 'Bearer '.$this->token])->assertCreated();

        $user = User::where('email', 'user@example.com')->firstOrFail();

        // Read
        $this->getJson('/api/v1/users', ['Authorization' => 'Bearer '.$this->token])->assertOk();

        // Update
        $this->putJson("/api/v1/users/{$user->id}", [
            'name' => 'Updated User',
            'email' => 'user@example.com',
            'employee_id' => $employee->id,
        ], ['Authorization' => 'Bearer '.$this->token])->assertOk();

        // Delete
        $this->deleteJson("/api/v1/users/{$user->id}", [], ['Authorization' => 'Bearer '.$this->token])->assertNoContent();
    }

    public function test_cannot_delete_self(): void
    {
        $this->deleteJson("/api/v1/users/{$this->admin->id}", [], ['Authorization' => 'Bearer '.$this->token])
            ->assertForbidden();
    }

    public function test_employee_id_validation(): void
    {
        // Non-existent employee_id
        $this->postJson('/api/v1/users', [
            'name' => 'Test User',
            'email' => 'user@example.com',
            'password' => 'password',
            'employee_id' => 999,
        ], ['Authorization' => 'Bearer '.$this->token])->assertUnprocessable();

        // Duplicate employee_id
        $employee = Employee::factory()->create();
        User::create([
            'name' => 'Existing User',
            'email' => 'existing@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->postJson('/api/v1/users', [
            'name' => 'Test User',
            'email' => 'user@example.com',
            'password' => 'password',
            'employee_id' => $employee->id,
        ], ['Authorization' => 'Bearer '.$this->token])->assertUnprocessable();
    }
}
