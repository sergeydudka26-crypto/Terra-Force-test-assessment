<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Employee;
use App\Models\Manufacturer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class CrudApiTest extends TestCase
{
    use RefreshDatabase;

    private string $token;

    protected function setUp(): void
    {
        parent::setUp();
        $employee = Employee::factory()->create();
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);
        $this->token = $user->createToken('test')->plainTextToken;
    }

    /** @return array<string, string> */
    private function headers(): array
    {
        return ['Authorization' => 'Bearer '.$this->token];
    }

    public function test_manufacturer_crud_and_relation_sync(): void
    {
        $dealer = Dealer::create([
            'name' => 'Test Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);

        $create = $this->postJson('/api/v1/manufacturers', [
            'name' => 'Test Manufacturer',
            'country' => 'Test Country',
            'dealer_id' => [$dealer->id],
        ], $this->headers());

        $create->assertCreated()
            ->assertJsonPath('data.name', 'Test Manufacturer');

        $manufacturer = Manufacturer::query()->where('name', 'Test Manufacturer')->firstOrFail();
        $this->assertTrue($manufacturer->dealers()->whereKey($dealer->id)->exists());

        $this->putJson("/api/v1/manufacturers/{$manufacturer->id}", [
            'name' => 'Updated Manufacturer',
            'country' => 'Updated Country',
            'dealer_id' => [],
        ], $this->headers())->assertOk()
            ->assertJsonPath('data.name', 'Updated Manufacturer');

        $this->assertFalse($manufacturer->fresh()->dealers()->exists());
    }

    public function test_dealer_crud_and_relation_sync(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Test Manufacturer',
            'country' => 'Test Country',
        ]);

        $create = $this->postJson('/api/v1/dealers', [
            'name' => 'Test Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
            'manufacturer_id' => [$manufacturer->id],
        ], $this->headers());

        $create->assertCreated()
            ->assertJsonPath('data.name', 'Test Dealer');

        $dealer = Dealer::query()->where('name', 'Test Dealer')->firstOrFail();
        $this->assertTrue($dealer->manufacturers()->whereKey($manufacturer->id)->exists());
    }

    public function test_car_requires_existing_manufacturer_dealer_relation(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Test Manufacturer',
            'country' => 'Test Country',
        ]);
        $dealer = Dealer::create([
            'name' => 'Test Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);

        $this->postJson('/api/v1/cars', [
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer->id,
            'model' => 'Test Model',
            'color' => 'blue',
            'vin' => '12345678901234567',
            'engine_volume' => 2000,
            'status' => 'in_stock',
            'transmission' => 'automatic',
            'drive_type' => 'awd',
            'fuel_type' => 'petrol',
            'body_type' => 'sedan',
            'trim_level' => 'base',
            'condition' => 'new',
            'year' => 2025,
            'price' => 30000,
        ], $this->headers())->assertUnprocessable();

        $dealer->manufacturers()->attach($manufacturer);

        $this->postJson('/api/v1/cars', [
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer->id,
            'model' => 'Test Model',
            'color' => 'blue',
            'vin' => '12345678901234567',
            'engine_volume' => 2000,
            'status' => 'in_stock',
            'transmission' => 'automatic',
            'drive_type' => 'awd',
            'fuel_type' => 'petrol',
            'body_type' => 'sedan',
            'trim_level' => 'base',
            'condition' => 'new',
            'year' => 2025,
            'price' => 30000,
        ], $this->headers())->assertCreated();

        $this->assertDatabaseHas('cars', [
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer->id,
            'vin' => '12345678901234567',
        ]);
    }

    public function test_manufacturer_with_car_cannot_be_deleted(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Test Manufacturer',
            'country' => 'Test Country',
        ]);
        $dealer = Dealer::create([
            'name' => 'Test Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);
        $dealer->manufacturers()->attach($manufacturer);

        Car::create([
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer->id,
            'model' => 'Test Model',
            'color' => 'blue',
            'vin' => '12345678901234567',
            'engine_volume' => 2000,
            'status' => 'in_stock',
            'transmission' => 'automatic',
            'drive_type' => 'awd',
            'fuel_type' => 'petrol',
            'body_type' => 'sedan',
            'trim_level' => 'base',
            'condition' => 'new',
            'year' => 2025,
            'price' => 30000,
        ]);

        $this->deleteJson("/api/v1/manufacturers/{$manufacturer->id}", [], $this->headers())
            ->assertConflict();
    }

    public function test_employee_crud(): void
    {
        $dealer = Dealer::create([
            'name' => 'Employee Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);

        $payload = $this->employeePayload($dealer);

        $create = $this->postJson('/api/v1/employees', $payload, $this->headers());
        $create->assertCreated()
            ->assertJsonPath('data.first_name', 'John')
            ->assertJsonPath('data.dealer.id', $dealer->id);

        $employee = Employee::query()->where('email', 'john.employee@example.com')->firstOrFail();

        $this->getJson("/api/v1/employees/{$employee->id}", $this->headers())
            ->assertOk()
            ->assertJsonPath('data.email', 'john.employee@example.com');

        $this->putJson("/api/v1/employees/{$employee->id}", [
            ...$payload,
            'first_name' => 'Jane',
        ], $this->headers())->assertOk()
            ->assertJsonPath('data.first_name', 'Jane');

        $this->getJson('/api/v1/employees?sort[id]=desc', $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $employee->id);

        $this->deleteJson("/api/v1/employees/{$employee->id}", [], $this->headers())
            ->assertNoContent();

        $this->assertSoftDeleted('employees', ['id' => $employee->id]);
    }

    public function test_employee_email_must_be_unique(): void
    {
        $dealer = Dealer::create([
            'name' => 'Unique Email Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);

        $existing = $this->createEmployee($dealer);
        $payload = $this->employeePayload($dealer);
        $payload['email'] = $existing->email;

        $this->postJson('/api/v1/employees', $payload, $this->headers())
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');

        $this->putJson("/api/v1/employees/{$existing->id}", [
            ...$payload,
            'email' => $existing->email,
        ], $this->headers())->assertOk();
    }

    public function test_employee_requires_dealer(): void
    {
        $payload = $this->employeePayload(null);

        $this->postJson('/api/v1/employees', $payload, $this->headers())
            ->assertUnprocessable()
            ->assertJsonValidationErrors('dealer_id');
    }

    public function test_employee_linked_to_user_cannot_be_deleted(): void
    {
        $dealer = Dealer::create([
            'name' => 'Head Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);
        $employee = $this->createEmployee($dealer);

        User::create([
            'name' => 'Department Head',
            'email' => 'head@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->deleteJson("/api/v1/employees/{$employee->id}", [], $this->headers())
            ->assertConflict();

        $this->assertDatabaseHas('employees', ['id' => $employee->id, 'deleted_at' => null]);
    }

    /** @return array<string, mixed> */
    private function employeePayload(?Dealer $dealer): array
    {
        return [
            'first_name' => 'John',
            'last_name' => 'Employee',
            'email' => 'john.employee@example.com',
            'phone' => '+1 555 123 4567',
            'status' => 'active',
            'salary' => 5000,
            'dealer_id' => $dealer?->id,
            'position' => 'Developer',
            'hire_date' => '2026-01-01',
            'fired_date' => null,
            'department' => 'Sales',
            'address' => 'Test Address',
        ];
    }

    private function createEmployee(Dealer $dealer): Employee
    {
        return Employee::create([
            'first_name' => 'Existing',
            'last_name' => 'Employee',
            'email' => 'existing.employee@example.com',
            'phone' => null,
            'status' => 'active',
            'salary' => 4000,
            'dealer_id' => $dealer->id,
            'position' => 'Manager',
            'hire_date' => '2026-01-01',
            'fired_date' => null,
            'department' => 'Sales',
            'address' => null,
        ]);
    }
}
