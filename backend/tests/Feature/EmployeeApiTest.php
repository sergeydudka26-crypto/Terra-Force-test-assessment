<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Dealer;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class EmployeeApiTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    private string $token;

    private Dealer $dealer;

    protected function setUp(): void
    {
        parent::setUp();

        $this->dealer = Dealer::factory()->create();
        $this->user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => null,
        ]);
        $this->token = $this->user->createToken('test')->plainTextToken;
    }

    /** @return array<string, string> */
    private function headers(): array
    {
        return ['Authorization' => 'Bearer '.$this->token];
    }

    /** @return array<string, mixed> */
    private function employeePayload(): array
    {
        return [
            'first_name' => 'John',
            'last_name' => 'Doe',
            'email' => 'john@example.com',
            'phone' => '+380501234567',
            'status' => 'active',
            'salary' => 50000,
            'dealer_id' => $this->dealer->id,
            'position' => 'Manager',
            'hire_date' => '2025-01-15',
            'department' => 'Sales',
        ];
    }

    public function test_can_list_employees(): void
    {
        Employee::factory()->count(3)->create();

        $this->getJson('/api/v1/employees', $this->headers())
            ->assertOk()
            ->assertJsonCount(3, 'data');
    }

    public function test_can_list_employees_with_filter(): void
    {
        $employee = Employee::factory()->create(['first_name' => 'Jane']);

        $this->getJson('/api/v1/employees?filter[first_name]=Jane', $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $employee->id);
    }

    public function test_can_list_employees_with_sort_array(): void
    {
        Employee::factory()->count(3)->create();

        $this->getJson('/api/v1/employees?sort[first_name]=desc', $this->headers())
            ->assertOk()
            ->assertJsonStructure(['data' => ['*' => ['first_name']]]);
    }

    public function test_can_create_employee(): void
    {
        $this->postJson('/api/v1/employees', $this->employeePayload(), $this->headers())
            ->assertCreated()
            ->assertJsonStructure(['data' => [
                'id', 'first_name', 'last_name', 'email', 'status', 'dealer', 'phone',
                'salary', 'dealer_id', 'position', 'hire_date', 'fired_date', 'department', 'address',
            ]]);

        $this->assertDatabaseHas('employees', ['first_name' => 'John', 'last_name' => 'Doe']);
    }

    public function test_can_show_employee(): void
    {
        $employee = Employee::factory()->create(['dealer_id' => $this->dealer->id]);

        $this->getJson("/api/v1/employees/{$employee->id}", $this->headers())
            ->assertOk()
            ->assertJsonPath('data.id', $employee->id)
            ->assertJsonStructure(['data' => ['id', 'first_name', 'last_name', 'email', 'dealer', 'status']]);
    }

    public function test_can_update_employee(): void
    {
        $employee = Employee::factory()->create();

        $this->putJson("/api/v1/employees/{$employee->id}", [
            ...$this->employeePayload(),
            'first_name' => 'Updated',
        ], $this->headers())
            ->assertOk()
            ->assertJsonPath('data.first_name', 'Updated');

        $this->assertDatabaseHas('employees', ['id' => $employee->id, 'first_name' => 'Updated']);
    }

    public function test_can_delete_employee(): void
    {
        $employee = Employee::factory()->create();

        $this->deleteJson("/api/v1/employees/{$employee->id}", [], $this->headers())
            ->assertNoContent();

        $this->assertSoftDeleted('employees', ['id' => $employee->id]);
    }

    public function test_cannot_delete_employee_linked_to_user(): void
    {
        $employee = Employee::factory()->create();
        User::create([
            'name' => 'Linked User',
            'email' => 'linked@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->deleteJson("/api/v1/employees/{$employee->id}", [], $this->headers())
            ->assertStatus(409)
            ->assertJsonStructure(['message']);
    }

    public function test_can_list_employees_with_dealer_id_filter(): void
    {
        $dealer = Dealer::factory()->create();
        Employee::factory()->create(['dealer_id' => $dealer->id]);
        Employee::factory()->create(['dealer_id' => Dealer::factory()->create()->id]);

        $this->getJson('/api/v1/employees?filter[dealer_id]='.$dealer->id, $this->headers())
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', Employee::where('dealer_id', $dealer->id)->first()->id);
    }
}
