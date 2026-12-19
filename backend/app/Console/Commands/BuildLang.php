<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

#[Signature('app:build-lang')]
#[Description('Build language files from database')]
class BuildLang extends Command
{
    public function handle(): void
    {
        $languages = ['english', 'ukrainian', 'spain', 'french', 'german'];
        $services = [Service::Common, Service::Back];

        $translates = Translate::whereIn('service', $services)->get();

        foreach ($languages as $language) {
            $data = $translates->pluck($language, 'alias')->toArray();
            $content = "<?php\n\ndeclare(strict_types=1);\n\nreturn ".var_export($data, true).";\n";

            $path = lang_path("{$language}.php");
            File::put($path, $content);
        }

        $this->info('Language files built successfully.');
    }
}
