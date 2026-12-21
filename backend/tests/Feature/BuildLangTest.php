<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class BuildLangTest extends TestCase
{
    use RefreshDatabase;

    private string $tempLangDir;

    protected function setUp(): void
    {
        parent::setUp();

        $this->tempLangDir = sys_get_temp_dir().'/laravel-build-lang-test-'.uniqid('', true);
        @mkdir($this->tempLangDir, 0777, true);

        $this->app->useLangPath($this->tempLangDir);
    }

    protected function tearDown(): void
    {
        parent::tearDown();

        File::deleteDirectory($this->tempLangDir);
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

        $exitCode = Artisan::call('app:build-lang');

        $this->assertEquals(0, $exitCode);

        $this->assertTrue(File::exists($this->tempLangDir.'/english.php'));
        $this->assertTrue(File::exists($this->tempLangDir.'/ukrainian.php'));
        $this->assertTrue(File::exists($this->tempLangDir.'/spain.php'));
        $this->assertTrue(File::exists($this->tempLangDir.'/french.php'));
        $this->assertTrue(File::exists($this->tempLangDir.'/german.php'));

        $content = File::get($this->tempLangDir.'/english.php');
        $this->assertStringContainsString('test.alias', $content);
        $this->assertStringContainsString('Test', $content);
    }
}
