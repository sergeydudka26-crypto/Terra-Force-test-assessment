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

class ManufacturerApiTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    private string $token;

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
    }

    /** @return array<string, string> */
    private function headers(): array
    {
        return ['Authorization' => 'Bearer '.$this->token];
    }

    /** @return array<string, mixed> */
    private function manufacturerPayload(): array
    {
        return [
            'name' => 'Test Manufacturer',
            'country' => 'Test Country',
            'website' => 'https://example.com',
            'dealer_id' => [],
        ];
    }

    public function test_can_list_manufacturers(): void
    {
        Manufacturer::factory()->count(3)->create();

        $this->getJson('/api/v1/manufacturers', $this->headers())
            ->assertOk()
            ->assertJsonCount(3, 'data');
    }

    public function test_can_list_manufacturers_with_filter(): void
    {
        $manufacturer = Manufacturer::factory()->create(['name' => 'Ford']);

        $this->getJson('/api/v1/manufacturers?filter[name]=Ford', $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $manufacturer->id);
    }

    public function test_can_list_manufacturers_with_sort_array(): void
    {
        Manufacturer::factory()->count(3)->create();

        $this->getJson('/api/v1/manufacturers?sort[name]=desc', $this->headers())
            ->assertOk()
            ->assertJsonStructure(['data' => ['*' => ['name']]]);
    }

    public function test_can_create_manufacturer(): void
    {
        $dealer = Dealer::factory()->create();

        $this->postJson('/api/v1/manufacturers', array_merge($this->manufacturerPayload(), [
            'dealer_id' => [$dealer->id],
        ]), $this->headers())
            ->assertCreated()
            ->assertJsonStructure([
                'data' => ['id', 'name', 'country', 'dealers'],
            ]);

        $this->assertDatabaseHas('manufacturers', ['name' => 'Test Manufacturer']);
        $this->assertDatabaseHas('dealer_manufacturer', [
            'manufacturer_id' => Manufacturer::where('name', 'Test Manufacturer')->value('id'),
            'dealer_id' => $dealer->id,
        ]);
    }

    public function test_cannot_create_manufacturer_dealer_id_not_array(): void
    {
        $payload = $this->manufacturerPayload();
        $payload['dealer_id'] = 1; // string/int instead of array

        $this->postJson('/api/v1/manufacturers', $payload, $this->headers())
            ->assertUnprocessable()
            ->assertJsonValidationErrors('dealer_id');
    }

    public function test_can_show_manufacturer(): void
    {
        $manufacturer = Manufacturer::factory()->create();

        $this->getJson("/api/v1/manufacturers/{$manufacturer->id}", $this->headers())
            ->assertOk()
            ->assertJsonPath('data.id', $manufacturer->id)
            ->assertJsonStructure([
                'data' => ['id', 'name', 'country', 'dealers', 'cars_count', 'dealers_count'],
            ]);
    }

    public function test_can_update_manufacturer(): void
    {
        $manufacturer = Manufacturer::factory()->create();

        $this->putJson("/api/v1/manufacturers/{$manufacturer->id}", [
            ...$this->manufacturerPayload(),
            'name' => 'Updated Manufacturer',
        ], $this->headers())
            ->assertOk()
            ->assertJsonPath('data.name', 'Updated Manufacturer');

        $this->assertDatabaseHas('manufacturers', ['id' => $manufacturer->id, 'name' => 'Updated Manufacturer']);
    }

    public function test_can_delete_manufacturer(): void
    {
        $manufacturer = Manufacturer::factory()->create();

        $this->deleteJson("/api/v1/manufacturers/{$manufacturer->id}", [], $this->headers())
            ->assertNoContent();

        $this->assertSoftDeleted('manufacturers', ['id' => $manufacturer->id]);
    }

    public function test_cannot_delete_manufacturer_with_cars(): void
    {
        $manufacturer = Manufacturer::factory()->create();
        Car::factory()->create(['manufacturer_id' => $manufacturer->id]);

        $this->deleteJson("/api/v1/manufacturers/{$manufacturer->id}", [], $this->headers())
            ->assertStatus(409)
            ->assertJsonStructure(['message']);
    }

    public function test_can_list_manufacturers_with_cars_count_filter(): void
    {
        $manufacturer = Manufacturer::factory()->create();
        Car::factory()->count(2)->create(['manufacturer_id' => $manufacturer->id]);
        Manufacturer::factory()->create();

        $this->getJson('/api/v1/manufacturers?filter[cars_count]=2', $this->headers())
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $manufacturer->id);
    }

    public function test_can_list_manufacturers_with_dealers_count_filter(): void
    {
        $manufacturer = Manufacturer::factory()->create();
        $dealers = Dealer::factory()->count(2)->create();
        Manufacturer::factory()->create();

        $manufacturer->dealers()->sync($dealers->pluck('id')->all());

        $this->getJson('/api/v1/manufacturers?filter[dealers_count]=2', $this->headers())
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $manufacturer->id);
    }
}
