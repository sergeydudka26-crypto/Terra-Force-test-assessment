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

class CarApiTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    private string $token;

    private Manufacturer $manufacturer;

    private Dealer $dealer;

    protected function setUp(): void
    {
        parent::setUp();

        $employee = Employee::factory()->create();
        $this->user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);
        $this->token = $this->user->createToken('test')->plainTextToken;

        $this->manufacturer = Manufacturer::factory()->create();
        $this->dealer = Dealer::factory()->create();
        $this->dealer->manufacturers()->attach($this->manufacturer);
    }

    /** @return array<string, string> */
    private function headers(): array
    {
        return ['Authorization' => 'Bearer '.$this->token];
    }

    /** @return array<string, mixed> */
    private function carPayload(): array
    {
        return [
            'manufacturer_id' => $this->manufacturer->id,
            'dealer_id' => $this->dealer->id,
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
        ];
    }

    public function test_can_list_cars(): void
    {
        Car::factory()->count(3)->create();

        $this->getJson('/api/v1/cars', $this->headers())
            ->assertOk()
            ->assertJsonCount(3, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => [
                        'id', 'manufacturer', 'dealer', 'model', 'color', 'vin',
                        'engine_volume', 'status', 'transmission', 'drive_type',
                        'fuel_type', 'body_type', 'trim_level', 'condition', 'year', 'price',
                    ],
                ],
                'meta', 'links',
            ]);
    }

    public function test_can_list_cars_with_filter(): void
    {
        $car = Car::factory()->create(['model' => 'Unique Model Filter']);

        $this->getJson('/api/v1/cars?filter[model]=Unique', $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $car->id);
    }

    public function test_can_list_cars_with_flat_filter(): void
    {
        $car = Car::factory()->create(['color' => 'red']);

        $this->getJson('/api/v1/cars?color=red', $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $car->id);
    }

    public function test_can_list_cars_with_relation_filter(): void
    {
        $car = Car::factory()->create(['manufacturer_id' => $this->manufacturer->id]);

        $this->getJson('/api/v1/cars?filter[manufacturer]='.$this->manufacturer->name, $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $car->id);
    }

    public function test_can_list_cars_with_sort_array(): void
    {
        Car::factory()->count(3)->create();

        $this->getJson('/api/v1/cars?sort[id]=desc', $this->headers())
            ->assertOk()
            ->assertJsonStructure(['data' => ['*' => ['id']]]);
    }

    public function test_can_list_cars_with_pagination(): void
    {
        Car::factory()->count(20)->create();

        $this->getJson('/api/v1/cars?limit=5', $this->headers())
            ->assertOk()
            ->assertJsonCount(5, 'data')
            ->assertJsonStructure(['meta' => ['current_page', 'last_page', 'per_page', 'total']]);
    }

    public function test_can_create_car(): void
    {
        $response = $this->postJson('/api/v1/cars', $this->carPayload(), $this->headers());

        $response->assertCreated()
            ->assertJsonStructure([
                'data' => [
                    'id', 'manufacturer', 'dealer', 'model', 'color', 'vin',
                    'engine_volume', 'status', 'transmission', 'drive_type',
                    'fuel_type', 'body_type', 'trim_level', 'condition', 'year', 'price',
                ],
            ]);

        $this->assertDatabaseHas('cars', [
            'manufacturer_id' => $this->manufacturer->id,
            'dealer_id' => $this->dealer->id,
            'vin' => '12345678901234567',
        ]);
    }

    public function test_cannot_create_car_without_manufacturer_dealer_relation(): void
    {
        $unrelatedManufacturer = Manufacturer::factory()->create();
        $unrelatedDealer = Dealer::factory()->create();

        $this->postJson('/api/v1/cars', array_merge($this->carPayload(), [
            'manufacturer_id' => $unrelatedManufacturer->id,
            'dealer_id' => $unrelatedDealer->id,
        ]), $this->headers())->assertUnprocessable();
    }

    public function test_cannot_create_car_with_duplicate_vin(): void
    {
        Car::factory()->create(['vin' => '12345678901234567']);

        $this->postJson('/api/v1/cars', $this->carPayload(), $this->headers())
            ->assertUnprocessable()
            ->assertJsonValidationErrors('vin');
    }

    public function test_can_show_car(): void
    {
        $car = Car::factory()->create();

        $this->getJson("/api/v1/cars/{$car->id}", $this->headers())
            ->assertOk()
            ->assertJsonPath('data.id', $car->id)
            ->assertJsonStructure([
                'data' => [
                    'id', 'manufacturer', 'dealer', 'model', 'color', 'vin',
                    'engine_volume', 'status', 'transmission', 'drive_type',
                    'fuel_type', 'body_type', 'trim_level', 'condition', 'year', 'price',
                ],
            ]);
    }

    public function test_can_update_car(): void
    {
        $car = Car::factory()->create();

        $this->putJson("/api/v1/cars/{$car->id}", [
            ...$this->carPayload(),
            'model' => 'Updated Model',
        ], $this->headers())
            ->assertOk()
            ->assertJsonPath('data.model', 'Updated Model');

        $this->assertDatabaseHas('cars', [
            'id' => $car->id,
            'model' => 'Updated Model',
        ]);
    }

    public function test_can_delete_car(): void
    {
        $car = Car::factory()->create();

        $this->deleteJson("/api/v1/cars/{$car->id}", [], $this->headers())
            ->assertNoContent();

        $this->assertSoftDeleted('cars', ['id' => $car->id]);
    }

    public function test_unknown_filter_key_returns_422(): void
    {
        $this->getJson('/api/v1/cars?filter[unknown]=x', $this->headers())
            ->assertUnprocessable();
    }

    public function test_limit_above_100_returns_422(): void
    {
        $this->getJson('/api/v1/cars?limit=101', $this->headers())
            ->assertUnprocessable();
    }
}
