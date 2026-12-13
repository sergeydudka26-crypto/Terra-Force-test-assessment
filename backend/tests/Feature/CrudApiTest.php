<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Foundation\Testing\RefreshDatabase;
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
}
