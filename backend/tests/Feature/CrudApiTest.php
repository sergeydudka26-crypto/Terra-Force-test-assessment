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
        ]);

        $create->assertCreated()
            ->assertJsonPath('name', 'Test Manufacturer');

        $manufacturer = Manufacturer::query()->where('name', 'Test Manufacturer')->firstOrFail();
        $this->assertTrue($manufacturer->dealers()->whereKey($dealer->id)->exists());

        $this->putJson("/api/v1/manufacturers/{$manufacturer->id}", [
            'name' => 'Updated Manufacturer',
            'country' => 'Updated Country',
            'dealer_id' => [],
        ])->assertOk()
            ->assertJsonPath('name', 'Updated Manufacturer');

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
        ]);

        $create->assertCreated()
            ->assertJsonPath('name', 'Test Dealer');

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
            'size' => 'sedan',
            'color' => 'blue',
            'fuel' => 'electric',
        ])->assertUnprocessable();

        $dealer->manufacturers()->attach($manufacturer);

        $this->postJson('/api/v1/cars', [
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer->id,
            'model' => 'Test Model',
            'size' => 'sedan',
            'color' => 'blue',
            'fuel' => 'electric',
        ])->assertCreated();

        $this->assertDatabaseHas('cars', [
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer->id,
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
            'size' => 'sedan',
            'color' => 'blue',
            'fuel' => 'electric',
        ]);

        $this->deleteJson("/api/v1/manufacturers/{$manufacturer->id}")
            ->assertConflict();
    }

    public function test_employee_crud(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Employee Manufacturer',
            'country' => 'Test Country',
        ]);
        $dealer = Dealer::create([
            'name' => 'Employee Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);
        $dealer->manufacturers()->attach($manufacturer);

        $payload = $this->employeePayload($manufacturer, $dealer);

        $create = $this->postJson('/api/v1/employees', $payload);
        $create->assertCreated()
            ->assertJsonPath('first_name', 'John')
            ->assertJsonPath('manufacturer.id', $manufacturer->id)
            ->assertJsonPath('dealer.id', $dealer->id);

        $employee = Employee::query()->where('email', 'john.employee@example.com')->firstOrFail();

        $this->getJson("/api/v1/employees/{$employee->id}")
            ->assertOk()
            ->assertJsonPath('email', 'john.employee@example.com');

        $this->putJson("/api/v1/employees/{$employee->id}", [
            ...$payload,
            'first_name' => 'Jane',
        ])->assertOk()
            ->assertJsonPath('first_name', 'Jane');

        $this->getJson('/api/v1/employees')
            ->assertOk()
            ->assertJsonPath('data.0.id', $employee->id);

        $this->deleteJson("/api/v1/employees/{$employee->id}")
            ->assertNoContent();

        $this->assertSoftDeleted('employees', ['id' => $employee->id]);
    }

    public function test_employee_email_must_be_unique(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Unique Email Manufacturer',
            'country' => 'Test Country',
        ]);

        $existing = $this->createEmployee($manufacturer);
        $payload = $this->employeePayload($manufacturer);
        $payload['email'] = $existing->email;

        $this->postJson('/api/v1/employees', $payload)
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');

        $this->putJson("/api/v1/employees/{$existing->id}", [
            ...$payload,
            'email' => $existing->email,
        ])->assertOk();
    }

    public function test_employee_requires_matching_manufacturer_and_dealer(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Linked Manufacturer',
            'country' => 'Test Country',
        ]);
        $dealer = Dealer::create([
            'name' => 'Unlinked Dealer',
            'city' => 'Test City',
            'country' => 'Test Country',
        ]);

        $payload = $this->employeePayload($manufacturer, $dealer);

        $this->postJson('/api/v1/employees', $payload)
            ->assertUnprocessable()
            ->assertJsonValidationErrors('manufacturer_id');
    }

    public function test_employee_linked_to_user_cannot_be_deleted(): void
    {
        $manufacturer = Manufacturer::create([
            'name' => 'Head Manufacturer',
            'country' => 'Test Country',
        ]);
        $employee = $this->createEmployee($manufacturer);

        User::create([
            'name' => 'Department Head',
            'email' => 'head@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->deleteJson("/api/v1/employees/{$employee->id}")
            ->assertConflict();

        $this->assertDatabaseHas('employees', ['id' => $employee->id, 'deleted_at' => null]);
    }

    /** @return array<string, mixed> */
    private function employeePayload(
        Manufacturer $manufacturer,
        ?Dealer $dealer = null,
    ): array {
        return [
            'first_name' => 'John',
            'last_name' => 'Employee',
            'email' => 'john.employee@example.com',
            'phone' => '+1 555 123 4567',
            'status' => 'active',
            'salary' => 5000,
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => $dealer?->id,
            'hire_date' => '2026-01-01',
            'fired_date' => null,
            'department' => 'Sales',
            'address' => 'Test Address',
        ];
    }

    private function createEmployee(Manufacturer $manufacturer): Employee
    {
        return Employee::create([
            'first_name' => 'Existing',
            'last_name' => 'Employee',
            'email' => 'existing.employee@example.com',
            'phone' => null,
            'status' => 'active',
            'salary' => 4000,
            'manufacturer_id' => $manufacturer->id,
            'dealer_id' => null,
            'hire_date' => '2026-01-01',
            'fired_date' => null,
            'department' => 'Sales',
            'address' => null,
        ]);
    }
}
