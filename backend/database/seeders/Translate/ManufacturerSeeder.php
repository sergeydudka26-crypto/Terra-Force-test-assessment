<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class ManufacturerSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Errors
            ['alias' => 'frontend.manufacturers.error.delete', 'service' => Service::Front, 'english' => "Can't delete manufacturer! Maybe it has relations.", 'ukrainian' => "Не можна видалити виробника! Можливо, у нього є зв'язки.", 'spain' => 'No se puede eliminar el fabricante! Puede que tenga relaciones.', 'french' => 'Impossible de supprimer le fabricant ! Il a peut-être des relations.', 'german' => 'Hersteller kann nicht gelöscht werden! Möglicherweise hat er Beziehungen.'],

            // Confirm delete
            ['alias' => 'frontend.confirm.delete_manufacturer.title', 'service' => Service::Front, 'english' => 'Delete manufacturer?', 'ukrainian' => 'Видалити виробника?', 'spain' => '¿Eliminar fabricante?', 'french' => 'Supprimer le fabricant ?', 'german' => 'Hersteller löschen?'],
            ['alias' => 'frontend.confirm.delete_manufacturer.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this manufacturer?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього виробника?', 'spain' => '¿Estás seguro de que quieres eliminar este fabricante?', 'french' => 'Êtes-vous sûr de vouloir supprimer ce fabricant ?', 'german' => 'Sind Sie sicher, dass Sie diesen Hersteller löschen möchten?'],

            // Pages & titles
            ['alias' => 'frontend.manufacturers.page.list', 'service' => Service::Front, 'english' => 'Manufacturers', 'ukrainian' => 'Виробники', 'spain' => 'Fabricantes', 'french' => 'Fabricants', 'german' => 'Hersteller'],
            ['alias' => 'frontend.manufacturers.page.create', 'service' => Service::Front, 'english' => 'Create Manufacturer', 'ukrainian' => 'Створити виробника', 'spain' => 'Crear fabricante', 'french' => 'Créer un fabricant', 'german' => 'Hersteller erstellen'],
            ['alias' => 'frontend.manufacturers.page.edit', 'service' => Service::Front, 'english' => 'Edit Manufacturer: {id}', 'ukrainian' => 'Редагувати виробника: {id}', 'spain' => 'Editar fabricante: {id}', 'french' => 'Modifier le fabricant: {id}', 'german' => 'Hersteller bearbeiten: {id}'],

            // Fields & form
            ['alias' => 'frontend.manufacturers.fields.name', 'service' => Service::Front, 'english' => 'Name', 'ukrainian' => 'Назва', 'spain' => 'Nombre', 'french' => 'Nom', 'german' => 'Name'],
            ['alias' => 'frontend.manufacturers.fields.country', 'service' => Service::Front, 'english' => 'Country', 'ukrainian' => 'Країна', 'spain' => 'País', 'french' => 'Pays', 'german' => 'Land'],
            ['alias' => 'frontend.manufacturers.fields.cars', 'service' => Service::Front, 'english' => 'Cars', 'ukrainian' => 'Авто', 'spain' => 'Coches', 'french' => 'Voitures', 'german' => 'Autos'],
            ['alias' => 'frontend.manufacturers.fields.dealers', 'service' => Service::Front, 'english' => 'Dealers', 'ukrainian' => 'Дилери', 'spain' => 'Concesionarios', 'french' => 'Concessionnaires', 'german' => 'Händler'],
            ['alias' => 'frontend.manufacturers.fields.actions', 'service' => Service::Front, 'english' => 'Actions', 'ukrainian' => 'Дії', 'spain' => 'Acciones', 'french' => 'Actions', 'german' => 'Aktionen'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
