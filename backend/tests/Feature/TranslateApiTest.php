<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Enums\Service;
use App\Models\Employee;
use App\Models\Translate;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class TranslateApiTest extends TestCase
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
    private function translatePayload(): array
    {
        return [
            'alias' => 'test.translate',
            'service' => Service::Common->value,
            'english' => 'Test translation',
            'ukrainian' => 'Тестовий переклад',
            'spain' => 'Traducción de prueba',
            'french' => 'Traduction de test',
            'german' => 'Testübersetzung',
        ];
    }

    /** @param  array<string, mixed>  $overrides */
    private function makeTranslate(array $overrides = []): Translate
    {
        return Translate::create(array_merge([
            'alias' => 'test.make',
            'service' => Service::Common->value,
            'english' => 'Make test',
            'ukrainian' => 'Зробити тест',
            'spain' => 'Hacer prueba',
            'french' => 'Faire test',
            'german' => 'Test machen',
        ], $overrides));
    }

    public function test_can_list_translates(): void
    {
        $this->makeTranslate(['alias' => 'a.1']);
        $this->makeTranslate(['alias' => 'a.2']);
        $this->makeTranslate(['alias' => 'a.3']);

        $this->getJson('/api/v1/translates', $this->headers())
            ->assertOk()
            ->assertJsonCount(3, 'data');
    }

    public function test_can_create_translate(): void
    {
        $this->postJson('/api/v1/translates', $this->translatePayload(), $this->headers())
            ->assertCreated()
            ->assertJsonStructure([
                'data' => [
                    'id', 'alias', 'service', 'english', 'ukrainian', 'spain', 'french', 'german',
                ],
            ]);

        $this->assertDatabaseHas('translates', ['alias' => 'test.translate']);
    }

    public function test_cannot_create_translate_duplicate_alias(): void
    {
        $this->makeTranslate(['alias' => 'test.translate']);

        $this->postJson('/api/v1/translates', $this->translatePayload(), $this->headers())
            ->assertUnprocessable()
            ->assertJsonValidationErrors('alias');
    }

    public function test_can_show_translate(): void
    {
        $translate = $this->makeTranslate(['alias' => 'test.show']);

        $this->getJson("/api/v1/translates/{$translate->id}", $this->headers())
            ->assertOk()
            ->assertJsonPath('data.id', $translate->id)
            ->assertJsonPath('data.alias', 'test.show');
    }

    public function test_can_update_translate(): void
    {
        $translate = $this->makeTranslate(['alias' => 'test.update']);

        $this->putJson("/api/v1/translates/{$translate->id}", [
            ...$this->translatePayload(),
            'english' => 'New English',
        ], $this->headers())
            ->assertOk()
            ->assertJsonPath('data.english', 'New English');

        $this->assertDatabaseHas('translates', ['id' => $translate->id, 'english' => 'New English']);
    }

    public function test_can_delete_translate(): void
    {
        $translate = $this->makeTranslate(['alias' => 'test.delete']);

        $this->deleteJson("/api/v1/translates/{$translate->id}", [], $this->headers())
            ->assertNoContent();

        $this->assertDatabaseMissing('translates', ['id' => $translate->id]);
    }
}
