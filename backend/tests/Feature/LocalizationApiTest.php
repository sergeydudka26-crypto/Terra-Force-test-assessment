<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Employee;
use App\Models\Manufacturer;
use App\Models\Translate;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class LocalizationApiTest extends TestCase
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
    private function headers(?string $locale = null): array
    {
        $headers = ['Authorization' => 'Bearer '.$this->token];
        if ($locale !== null) {
            $headers['Accept-Language'] = $locale;
        }

        return $headers;
    }

    public function test_delete_dealer_with_cars_returns_translated_message_ukrainian(): void
    {
        $dealer = Dealer::factory()->create();
        Car::factory()->create(['dealer_id' => $dealer->id]);

        $this->deleteJson("/api/v1/dealers/{$dealer->id}", [], $this->headers('uk'))
            ->assertStatus(409)
            ->assertJsonPath('message', 'Не можна видалити сутність з зв\'язками.');
    }

    public function test_delete_dealer_with_cars_returns_english_by_default(): void
    {
        $dealer = Dealer::factory()->create();
        Car::factory()->create(['dealer_id' => $dealer->id]);

        $this->deleteJson("/api/v1/dealers/{$dealer->id}", [], $this->headers())
            ->assertStatus(409)
            ->assertJsonPath('message', "You can't delete entity with relations.");
    }

    public function test_delete_manufacturer_with_cars_returns_translated_message_ukrainian(): void
    {
        $manufacturer = Manufacturer::factory()->create();
        Car::factory()->create(['manufacturer_id' => $manufacturer->id]);

        $this->deleteJson("/api/v1/manufacturers/{$manufacturer->id}", [], $this->headers('uk'))
            ->assertStatus(409)
            ->assertJsonPath('message', 'Не можна видалити сутність з зв\'язками.');
    }

    public function test_delete_employee_linked_returns_translated_message_ukrainian(): void
    {
        $employee = Employee::factory()->create();
        User::create([
            'name' => 'Linked User',
            'email' => 'linked@example.com',
            'password' => Hash::make('password'),
            'employee_id' => $employee->id,
        ]);

        $this->deleteJson("/api/v1/employees/{$employee->id}", [], $this->headers('uk'))
            ->assertStatus(409)
            ->assertJsonPath('message', 'Не можна видалити працівника, пов\'язаного з користувачем.');
    }

    public function test_delete_self_returns_translated_message_ukrainian(): void
    {
        $this->deleteJson("/api/v1/users/{$this->user->id}", [], $this->headers('uk'))
            ->assertStatus(403)
            ->assertJsonPath('message', 'Не можна видалити себе.');
    }

    public function test_logout_returns_translated_message_ukrainian(): void
    {
        $this->postJson('/api/v1/auth/logout', [], $this->headers('uk'))
            ->assertOk()
            ->assertJsonPath('message', 'Вихід виконано успішно');
    }

    public function test_login_failed_returns_translated_message_ukrainian(): void
    {
        $this->postJson('/api/v1/auth/login', [
            'email' => 'test@example.com',
            'password' => 'wrong',
        ], ['Accept-Language' => 'uk'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email')
            ->assertJsonPath('errors.email.0', 'Вказані облікові дані не вірні.');
    }

    public function test_login_throttle_returns_translated_message_ukrainian(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/v1/auth/login', [
                'email' => 'test@example.com',
                'password' => 'wrong',
            ], ['Accept-Language' => 'uk']);
        }

        $this->postJson('/api/v1/auth/login', [
            'email' => 'test@example.com',
            'password' => 'wrong',
        ], ['Accept-Language' => 'uk'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email')
            ->assertJsonPath('errors.email.0', 'Занадто багато спроб входу. Спробуйте знову через 60 сек.');
    }

    public function test_422_validation_contains_translated_message_not_key(): void
    {
        $this->postJson('/api/v1/auth/login', [
            'email' => 'not-an-email',
            'password' => '',
        ], ['Accept-Language' => 'uk'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email')
            ->assertJsonPath('errors.email.0', 'Поле email має бути дійсною адресою електронної пошти.');
    }

    public function test_lang_files_match_database_drift_test(): void
    {
        $tempDir = sys_get_temp_dir().'/laravel-drift-test-'.uniqid('', true);
        @mkdir($tempDir, 0777, true);

        try {
            Artisan::call('app:build-lang', [
                '--backend-path' => $tempDir.'/backend',
                '--frontend-path' => $tempDir.'/frontend',
            ]);

            $aliases = Translate::pluck('alias')->toArray();

            foreach (['en', 'uk', 'es', 'fr', 'de'] as $locale) {
                $backend = json_decode(File::get($tempDir.'/backend/'.$locale.'.json'), true);
                $frontend = json_decode(File::get($tempDir.'/frontend/'.$locale.'.json'), true);

                $backendAliases = array_keys($backend);
                $frontendAliases = array_keys($frontend);

                foreach ($aliases as $alias) {
                    $service = Translate::where('alias', $alias)->value('service');
                    if ($service === 'common' || $service === 'back') {
                        $this->assertArrayHasKey($alias, $backend, "Drift: {$alias} missing from backend {$locale}.json");
                    }
                    if ($service === 'common' || $service === 'front') {
                        $this->assertArrayHasKey($alias, $frontend, "Drift: {$alias} missing from frontend {$locale}.json");
                    }
                }
            }
        } finally {
            File::deleteDirectory($tempDir);
        }
    }
}
