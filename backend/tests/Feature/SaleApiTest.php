<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Employee;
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

    public function test_can_list_sales_with_filters(): void
    {
        $dealer = Dealer::factory()->create();
        $employee = Employee::factory()->create();
        $car1 = Car::factory()->create();
        $car2 = Car::factory()->create();
        $car3 = Car::factory()->create();

        Sale::factory()->create(['dealer_id' => $dealer->id, 'employee_id' => $employee->id, 'car_id' => $car1->id, 'sold_at' => '2024-01-15']);
        Sale::factory()->create(['dealer_id' => $dealer->id, 'employee_id' => $employee->id, 'car_id' => $car2->id, 'sold_at' => '2024-06-20']);
        Sale::factory()->create(['dealer_id' => Dealer::factory()->create()->id, 'employee_id' => Employee::factory()->create()->id, 'car_id' => $car3->id, 'sold_at' => '2023-12-01']);

        // Filter by dealer_id
        $this->getJson('/api/v1/sales?filter[dealer_id]='.$dealer->id)
            ->assertOk()
            ->assertJsonCount(2, 'data');

        // Filter by employee_id
        $this->getJson('/api/v1/sales?filter[employee_id]='.$employee->id)
            ->assertOk()
            ->assertJsonCount(2, 'data');

        // Filter by car_id
        $this->getJson('/api/v1/sales?filter[car_id]='.$car1->id)
            ->assertOk()
            ->assertJsonCount(1, 'data');

        // Filter by from
        $this->getJson('/api/v1/sales?filter[from]=2024-01-01')
            ->assertOk()
            ->assertJsonCount(2, 'data');

        // Filter by to (matches sold_at <= 2024-03-31: Jan 15 + Dec 01)
        $this->getJson('/api/v1/sales?filter[to]=2024-03-31')
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_can_list_sales_with_sort(): void
    {
        Sale::factory()->create(['list_price' => 1000, 'sold_at' => '2024-01-01']);
        Sale::factory()->create(['list_price' => 2000, 'sold_at' => '2024-01-02']);
        Sale::factory()->create(['list_price' => 1500, 'sold_at' => '2024-01-03']);

        // Array sort format - allowed sorts are id, sold_at, price
        $this->getJson('/api/v1/sales?sort[sold_at]=desc')
            ->assertOk()
            ->assertJsonStructure(['data' => ['*' => ['sold_at']]]);

        $this->getJson('/api/v1/sales?sort[id]=asc')
            ->assertOk()
            ->assertJsonStructure(['data' => ['*' => ['id']]]);
    }

    public function test_can_list_sales_with_pagination(): void
    {
        Sale::factory()->count(25)->create();

        $response = $this->getJson('/api/v1/sales?limit=10');

        $response->assertOk()
            ->assertJsonCount(10, 'data')
            ->assertJsonStructure(['data', 'links', 'meta']);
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
