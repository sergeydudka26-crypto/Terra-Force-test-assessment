<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class ToastSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Frontend toasts
            ['alias' => 'frontend.toast.created', 'service' => Service::Front, 'english' => 'Created successfully.', 'ukrainian' => 'Створено успішно.', 'spain' => 'Creado con éxito.', 'french' => 'Créé avec succès.', 'german' => 'Erfolgreich erstellt.'],
            ['alias' => 'frontend.toast.updated', 'service' => Service::Front, 'english' => 'Updated successfully.', 'ukrainian' => 'Оновлено успішно.', 'spain' => 'Actualizado con éxito.', 'french' => 'Mis à jour avec succès.', 'german' => 'Erfolgreich aktualisiert.'],
            ['alias' => 'frontend.toast.deleted', 'service' => Service::Front, 'english' => 'Deleted successfully.', 'ukrainian' => 'Видалено успішно.', 'spain' => 'Eliminado con éxito.', 'french' => 'Supprimé avec succès.', 'german' => 'Erfolgreich gelöscht.'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
