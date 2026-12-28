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

class DealerApiTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    private string $token;

    private Manufacturer $manufacturer;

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
    }

    /** @return array<string, string> */
    private function headers(): array
    {
        return ['Authorization' => 'Bearer '.$this->token];
    }

    /** @return array<string, mixed> */
    private function dealerPayload(): array
    {
        return [
            'name' => 'Test Dealer',
            'city' => 'Test City',
            'address' => '123 Test St',
            'phone' => '+380501234567',
            'country' => 'Test Country',
            'manufacturer_id' => [$this->manufacturer->id],
        ];
    }

    public function test_can_list_dealers(): void
    {
        Dealer::factory()->count(3)->create();

        $this->getJson('/api/v1/dealers', $this->headers())
            ->assertOk()
            ->assertJsonCount(4, 'data');
    }

    public function test_can_list_dealers_with_filter(): void
    {
        $dealer = Dealer::factory()->create(['name' => 'Unique Kyiv Dealer']);

        $this->getJson('/api/v1/dealers?filter[name]=Unique Kyiv', $this->headers())
            ->assertOk()
            ->assertJsonPath('data.0.id', $dealer->id);
    }

    public function test_can_list_dealers_with_sort_array(): void
    {
        Dealer::factory()->count(3)->create();

        $this->getJson('/api/v1/dealers?sort[name]=desc', $this->headers())
            ->assertOk()
            ->assertJsonStructure(['data' => ['*' => ['name']]]);
    }

    public function test_can_create_dealer(): void
    {
        $this->postJson('/api/v1/dealers', $this->dealerPayload(), $this->headers())
            ->assertCreated()
            ->assertJsonStructure([
                'data' => ['id', 'name', 'city', 'country', 'manufacturers'],
            ]);

        $this->assertDatabaseHas('dealers', ['name' => 'Test Dealer', 'city' => 'Test City']);
        $dealerId = Dealer::where('name', 'Test Dealer')->value('id');
        $this->assertDatabaseHas('dealer_manufacturer', [
            'dealer_id' => $dealerId,
            'manufacturer_id' => $this->manufacturer->id,
        ]);
    }

    public function test_cannot_create_dealer_manufacturer_id_not_array(): void
    {
        $payload = $this->dealerPayload();
        $payload['manufacturer_id'] = $this->manufacturer->id; // string instead of array

        $this->postJson('/api/v1/dealers', $payload, $this->headers())
            ->assertUnprocessable()
            ->assertJsonValidationErrors('manufacturer_id');
    }

    public function test_can_show_dealer(): void
    {
        $dealer = Dealer::factory()->create();

        $this->getJson("/api/v1/dealers/{$dealer->id}", $this->headers())
            ->assertOk()
            ->assertJsonPath('data.id', $dealer->id)
            ->assertJsonStructure([
                'data' => ['id', 'name', 'city', 'country', 'manufacturers', 'cars_count', 'employees_count'],
            ]);
    }

    public function test_can_update_dealer(): void
    {
        $dealer = Dealer::factory()->create();

        $this->putJson("/api/v1/dealers/{$dealer->id}", [
            ...$this->dealerPayload(),
            'name' => 'Updated Dealer',
        ], $this->headers())
            ->assertOk()
            ->assertJsonPath('data.name', 'Updated Dealer');

        $this->assertDatabaseHas('dealers', ['id' => $dealer->id, 'name' => 'Updated Dealer']);
    }

    public function test_can_delete_dealer(): void
    {
        $dealer = Dealer::factory()->create();

        $this->deleteJson("/api/v1/dealers/{$dealer->id}", [], $this->headers())
            ->assertNoContent();

        $this->assertSoftDeleted('dealers', ['id' => $dealer->id]);
    }

    public function test_cannot_delete_dealer_with_cars(): void
    {
        $dealer = Dealer::factory()->create();
        Car::factory()->create(['dealer_id' => $dealer->id]);

        $this->deleteJson("/api/v1/dealers/{$dealer->id}", [], $this->headers())
            ->assertStatus(409)
            ->assertJsonStructure(['message']);
    }

    public function test_cannot_delete_dealer_with_employees(): void
    {
        $dealer = Dealer::factory()->create();
        Employee::factory()->create(['dealer_id' => $dealer->id]);

        $this->deleteJson("/api/v1/dealers/{$dealer->id}", [], $this->headers())
            ->assertStatus(409);
    }

    public function test_can_list_dealers_with_cars_count_filter(): void
    {
        $dealer = Dealer::factory()->create();
        Car::factory()->count(2)->create(['dealer_id' => $dealer->id]);
        Dealer::factory()->create();

        $this->getJson('/api/v1/dealers?filter[cars_count]=2', $this->headers())
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $dealer->id);
    }

    public function test_can_list_dealers_with_employees_count_filter(): void
    {
        $dealer = Dealer::factory()->create();
        Employee::factory()->count(2)->create(['dealer_id' => $dealer->id]);
        Dealer::factory()->create();

        $this->getJson('/api/v1/dealers?filter[employees_count]=2', $this->headers())
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $dealer->id);
    }
}
