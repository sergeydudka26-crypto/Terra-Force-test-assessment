<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Enums\Language;
use App\Enums\Service;
use App\Models\Translate;
use Database\Seeders\TranslateSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class BuildLangTest extends TestCase
{
    use RefreshDatabase;

    private string $tempBackendDir;

    private string $tempFrontendDir;

    protected function setUp(): void
    {
        parent::setUp();

        $this->tempBackendDir = sys_get_temp_dir().'/laravel-build-lang-backend-'.uniqid('', true);
        $this->tempFrontendDir = sys_get_temp_dir().'/laravel-build-lang-frontend-'.uniqid('', true);

        @mkdir($this->tempBackendDir, 0777, true);
        @mkdir($this->tempFrontendDir, 0777, true);
    }

    protected function tearDown(): void
    {
        parent::tearDown();

        File::deleteDirectory($this->tempBackendDir);
        File::deleteDirectory($this->tempFrontendDir);
    }

    public function test_build_lang_command_creates_language_files(): void
    {
        Translate::create([
            'alias' => 'test.alias',
            'service' => Service::Common->value,
            'english' => 'Test',
            'ukrainian' => 'Тест',
            'spain' => 'Prueba',
            'french' => 'Test',
            'german' => 'Test',
        ]);

        $exitCode = Artisan::call('app:build-lang', [
            '--backend-path' => $this->tempBackendDir,
            '--frontend-path' => $this->tempFrontendDir,
        ]);

        $this->assertEquals(0, $exitCode);

        $localeValues = array_map(
            fn (Language $language): string => $language->value,
            Language::cases(),
        );

        foreach ($localeValues as $locale) {
            $this->assertTrue(File::exists($this->tempBackendDir.'/'.$locale.'.json'), 'backend '.$locale.'.json missing');
            $this->assertTrue(File::exists($this->tempFrontendDir.'/'.$locale.'.json'), 'frontend '.$locale.'.json missing');
        }

        $locales = File::get($this->tempFrontendDir.'/locales.ts');
        $quotedLocales = implode(
            ', ',
            array_map(fn (string $locale): string => "'".$locale."'", $localeValues),
        );
        $this->assertStringContainsString("export const locales = [{$quotedLocales}] as const;", $locales);
        $this->assertStringContainsString(
            "export const defaultLocale: Locale = '".Language::En->value."';",
            $locales,
        );

        $content = json_decode(File::get($this->tempBackendDir.'/en.json'), true);
        $this->assertArrayHasKey('test.alias', $content);
        $this->assertEquals('Test', $content['test.alias']);
    }

    public function test_backend_excludes_front_only_rows(): void
    {
        Translate::create([
            'alias' => 'front.only',
            'service' => Service::Front->value,
            'english' => 'Front only',
            'ukrainian' => 'Тільки фронт',
            'spain' => 'Solo frente',
            'french' => 'Seulement front',
            'german' => 'Nur Front',
        ]);

        Artisan::call('app:build-lang', [
            '--backend-path' => $this->tempBackendDir,
            '--frontend-path' => $this->tempFrontendDir,
        ]);

        $content = json_decode(File::get($this->tempBackendDir.'/en.json'), true);
        $this->assertArrayNotHasKey('front.only', $content);
    }

    public function test_frontend_excludes_back_only_rows(): void
    {
        Translate::create([
            'alias' => 'back.only',
            'service' => Service::Back->value,
            'english' => 'Back only',
            'ukrainian' => 'Тільки бек',
            'spain' => 'Solo back',
            'french' => 'Seulement back',
            'german' => 'Nur Back',
        ]);

        Artisan::call('app:build-lang', [
            '--backend-path' => $this->tempBackendDir,
            '--frontend-path' => $this->tempFrontendDir,
        ]);

        $content = json_decode(File::get($this->tempFrontendDir.'/en.json'), true);
        $this->assertArrayNotHasKey('back.only', $content);
    }

    public function test_common_rows_appear_in_both_sets(): void
    {
        Translate::create([
            'alias' => 'common.alias',
            'service' => Service::Common->value,
            'english' => 'Common',
            'ukrainian' => 'Загальне',
            'spain' => 'Común',
            'french' => 'Commun',
            'german' => 'Gemeinsam',
        ]);

        Artisan::call('app:build-lang', [
            '--backend-path' => $this->tempBackendDir,
            '--frontend-path' => $this->tempFrontendDir,
        ]);

        $backend = json_decode(File::get($this->tempBackendDir.'/en.json'), true);
        $frontend = json_decode(File::get($this->tempFrontendDir.'/en.json'), true);

        $this->assertArrayHasKey('common.alias', $backend);
        $this->assertArrayHasKey('common', $frontend);
        $this->assertArrayHasKey('alias', $frontend['common']);
        $this->assertEquals('Common', $frontend['common']['alias']);
    }

    public function test_seeded_login_and_translations_menu_messages_are_generated(): void
    {
        $this->seed(TranslateSeeder::class);

        $exitCode = Artisan::call('app:build-lang', [
            '--backend-path' => $this->tempBackendDir,
            '--frontend-path' => $this->tempFrontendDir,
        ]);

        $this->assertSame(0, $exitCode);

        $messages = json_decode(File::get($this->tempFrontendDir.'/en.json'), true);
        $this->assertSame('Sign in', $messages['frontend']['auth']['login']['title']);
        $this->assertSame('Translations', $messages['frontend']['navbar']['translates']);
    }
}
