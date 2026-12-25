<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class CommonSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            ['alias' => 'common.yes', 'service' => Service::Common, 'english' => 'Yes', 'ukrainian' => 'Так', 'spain' => 'Sí', 'french' => 'Oui', 'german' => 'Ja'],
            ['alias' => 'common.no', 'service' => Service::Common, 'english' => 'No', 'ukrainian' => 'Ні', 'spain' => 'No', 'french' => 'Non', 'german' => 'Nein'],
            ['alias' => 'common.all', 'service' => Service::Common, 'english' => 'All', 'ukrainian' => 'Усі', 'spain' => 'Todos', 'french' => 'Tous', 'german' => 'Alle'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
