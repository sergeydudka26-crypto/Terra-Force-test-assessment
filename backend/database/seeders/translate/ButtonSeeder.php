<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class ButtonSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            ['alias' => 'button.create', 'service' => Service::Front, 'english' => 'Create', 'ukrainian' => 'Створити', 'spain' => 'Crear', 'french' => 'Créer', 'german' => 'Erstellen'],
            ['alias' => 'button.update', 'service' => Service::Front, 'english' => 'Update', 'ukrainian' => 'Оновити', 'spain' => 'Actualizar', 'french' => 'Mettre à jour', 'german' => 'Aktualisieren'],
            ['alias' => 'button.edit', 'service' => Service::Front, 'english' => 'Edit', 'ukrainian' => 'Редагувати', 'spain' => 'Editar', 'french' => 'Modifier', 'german' => 'Bearbeiten'],
            ['alias' => 'button.delete', 'service' => Service::Front, 'english' => 'Delete', 'ukrainian' => 'Видалити', 'spain' => 'Eliminar', 'french' => 'Supprimer', 'german' => 'Löschen'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
