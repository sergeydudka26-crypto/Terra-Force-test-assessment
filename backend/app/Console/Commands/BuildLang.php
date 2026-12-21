<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Enums\Language;
use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

#[Signature('app:build-lang {--backend-path= : Backend language output directory} {--frontend-path= : Frontend language output directory}')]
#[Description('Build language files from database')]
class BuildLang extends Command
{
    public function handle(): void
    {
        $paths = [
            $this->option('backend-path') ?? base_path('lang') => [Service::Common, Service::Back],
            $this->option('frontend-path') ?? base_path('../frontend/langs') => [Service::Front, Service::Common],
        ];

        $languages = Language::cases();

        foreach ($paths as $directory => $services) {
            $serviceValues = [];
            foreach ($services as $service) {
                $serviceValues[] = $service->value;
            }

            $rows = Translate::whereIn('service', $serviceValues)->get();

            foreach ($languages as $language) {
                $data = $rows->mapWithKeys(
                    fn (Translate $row): array => [$row->alias => $row->{$language->column()}],
                )->toArray();

                $content = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)."\n";

                $destination = rtrim($directory, '/').'/'.$language->value.'.json';

                File::ensureDirectoryExists(dirname($destination));
                File::put($destination, $content);
            }
        }

        $this->info('Language files built successfully.');
    }
}
