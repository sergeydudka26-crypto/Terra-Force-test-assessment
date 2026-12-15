<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Sale;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SaleApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->actingAs(User::factory()->create());
    }

    public function test_can_list_sales(): void
    {
        Sale::factory()->count(5)->create();

        $response = $this->getJson('/api/v1/sales');

        $response->assertStatus(200)
            ->assertJsonCount(5, 'data');
    }

    public function test_can_show_sale(): void
    {
        $sale = Sale::factory()->create();

        $response = $this->getJson("/api/v1/sales/{$sale->id}");

        $response->assertStatus(200)
            ->assertJsonPath('data.id', $sale->id);
    }

    public function test_cannot_create_sale(): void
    {
        $response = $this->postJson('/api/v1/sales', [
            'car_id' => 1,
            'dealer_id' => 1,
            'employee_id' => 1,
            'list_price' => 1000,
            'sold_price' => 900,
            'sold_at' => now()->toDateTimeString(),
        ]);

        $response->assertStatus(405);
    }

    public function test_cannot_update_sale(): void
    {
        $sale = Sale::factory()->create();

        $response = $this->putJson("/api/v1/sales/{$sale->id}", [
            'sold_price' => 800,
        ]);

        $response->assertStatus(405);
    }

    public function test_cannot_delete_sale(): void
    {
        $sale = Sale::factory()->create();

        $response = $this->deleteJson("/api/v1/sales/{$sale->id}");

        $response->assertStatus(405);
    }
}
