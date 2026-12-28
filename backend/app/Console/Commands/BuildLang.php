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
            [
                'directory' => $this->option('backend-path') ?? base_path('lang'),
                'services' => [Service::Common, Service::Back],
                'nest' => false,
            ],
            [
                'directory' => $this->option('frontend-path') ?? base_path('../frontend/langs'),
                'services' => [Service::Front, Service::Common],
                'nest' => true,
            ],
        ];

        $languages = Language::cases();

        foreach ($paths as $entry) {
            $serviceValues = [];
            foreach ($entry['services'] as $service) {
                $serviceValues[] = $service->value;
            }

            $rows = Translate::whereIn('service', $serviceValues)->get();

            foreach ($languages as $language) {
                $data = $rows->mapWithKeys(
                    fn (Translate $row): array => [$row->alias => $row->{$language->column()}],
                )->toArray();

                if ($entry['nest']) {
                    $data = $this->nestAliases($data);
                }

                $content = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)."\n";

                $destination = rtrim($entry['directory'], '/').'/'.$language->value.'.json';

                File::ensureDirectoryExists(dirname($destination));
                File::put($destination, $content);
            }
        }

        $localeValues = array_map(
            fn (Language $language): string => "'".$language->value."'",
            $languages,
        );
        $localeContent = sprintf(
            "export const locales = [%s] as const;\nexport type Locale = (typeof locales)[number];\nexport const defaultLocale: Locale = '%s';\n",
            implode(', ', $localeValues),
            Language::En->value,
        );
        File::put(
            rtrim($this->option('frontend-path') ?? base_path('../frontend/langs'), '/').'/locales.ts',
            $localeContent,
        );

        $this->info('Language files built successfully.');
    }

    /**
     * Convert flat dot-notation aliases (e.g. "frontend.toast.created") into
     * nested objects (e.g. {"frontend": {"toast": {"created": "..."}}}).
     * Used only for the frontend path; the backend keeps flat aliases (I18N-3).
     *
     * @param  array<string, mixed>  $flat
     * @return array<string, mixed>
     */
    private function nestAliases(array $flat): array
    {
        $result = [];
        foreach ($flat as $alias => $value) {
            $parts = explode('.', $alias);
            $last = array_pop($parts);
            $pointer = &$result;
            foreach ($parts as $part) {
                $existing = $pointer[$part] ?? null;
                if (! is_array($existing)) {
                    $pointer[$part] = [];
                    $existing = [];
                }
                $pointer = &$pointer[$part];
            }
            $pointer[$last] = $value;
            unset($pointer);
        }

        return $result;
    }
}
