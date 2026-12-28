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
        ], ['Authorization' => 'Bearer '.$this->token])
            ->assertCreated()
            ->assertJsonStructure(['data' => ['id', 'name', 'email', 'employee_id']]);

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
            ->assertForbidden()
            ->assertJsonStructure(['message']);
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

    public function test_employee_id_can_be_unassigned_on_create_and_update(): void
    {
        $this->postJson('/api/v1/users', [
            'name' => 'Unassigned User',
            'email' => 'unassigned@example.com',
            'password' => 'password',
            'employee_id' => null,
        ], ['Authorization' => 'Bearer '.$this->token])
            ->assertCreated();

        $user = User::where('email', 'unassigned@example.com')->firstOrFail();
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'employee_id' => null,
        ]);

        $employee = Employee::factory()->create();
        $user->update(['employee_id' => $employee->id]);

        $this->putJson("/api/v1/users/{$user->id}", [
            'name' => $user->name,
            'email' => $user->email,
            'employee_id' => null,
        ], ['Authorization' => 'Bearer '.$this->token])
            ->assertOk();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'employee_id' => null,
        ]);
    }

    public function test_user_employee_relation(): void
    {
        $employee = Employee::factory()->create();
        $user = User::create([
            'name' => 'Related User',
            'email' => 'related@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->assertInstanceOf(Employee::class, $user->employee);
        $this->assertEquals($employee->id, $user->employee->id);
    }

    public function test_can_show_user(): void
    {
        $employee = Employee::factory()->create();
        $user = User::create([
            'name' => 'Show User',
            'email' => 'show@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->getJson("/api/v1/users/{$user->id}", ['Authorization' => 'Bearer '.$this->token])
            ->assertOk()
            ->assertJsonPath('data.email', 'show@example.com')
            ->assertJsonMissingPath('data.password');
    }

    public function test_can_update_user_with_password(): void
    {
        $employee = Employee::factory()->create();
        $user = User::create([
            'name' => 'Password User',
            'email' => 'password@example.com',
            'password' => Hash::make('oldpassword'),
            'employee_id' => $employee->id,
        ]);

        $this->putJson("/api/v1/users/{$user->id}", [
            'name' => 'Password User',
            'email' => 'password@example.com',
            'password' => 'newpassword',
            'employee_id' => $employee->id,
        ], ['Authorization' => 'Bearer '.$this->token])
            ->assertOk();

        $this->assertTrue(Hash::check('newpassword', User::find($user->id)->password));
    }
}
