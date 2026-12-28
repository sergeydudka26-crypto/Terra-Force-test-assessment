<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class DealerSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Errors
            ['alias' => 'frontend.dealers.error.delete', 'service' => Service::Front, 'english' => "Can't delete dealer! Maybe it has relations.", 'ukrainian' => "Не можна видалити дилера! Можливо, у нього є зв'язки.", 'spain' => 'No se puede eliminar el concesionario! Puede que tenga relaciones.', 'french' => 'Impossible de supprimer le concessionnaire ! Il a peut-être des relations.', 'german' => 'Händler kann nicht gelöscht werden! Möglicherweise hat er Beziehungen.'],

            // Confirm delete
            ['alias' => 'frontend.confirm.delete_dealer.title', 'service' => Service::Front, 'english' => 'Delete dealer?', 'ukrainian' => 'Видалити дилера?', 'spain' => '¿Eliminar concesionario?', 'french' => 'Supprimer le concessionnaire ?', 'german' => 'Händler löschen?'],
            ['alias' => 'frontend.confirm.delete_dealer.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this dealer?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього дилера?', 'spain' => '¿Estás seguro de que quieres eliminar este concesionario?', 'french' => 'Êtes-vous sûr de vouloir supprimer ce concessionnaire ?', 'german' => 'Sind Sie sicher, dass Sie diesen Händler löschen möchten?'],

            // Pages & titles
            ['alias' => 'frontend.dealers.page.list', 'service' => Service::Front, 'english' => 'Dealers', 'ukrainian' => 'Дилери', 'spain' => 'Concesionarios', 'french' => 'Concessionnaires', 'german' => 'Händler'],
            ['alias' => 'frontend.dealers.page.create', 'service' => Service::Front, 'english' => 'Create Dealer', 'ukrainian' => 'Створити дилера', 'spain' => 'Crear concesionario', 'french' => 'Créer un concessionnaire', 'german' => 'Händler erstellen'],
            ['alias' => 'frontend.dealers.page.edit', 'service' => Service::Front, 'english' => 'Edit Dealer: {id}', 'ukrainian' => 'Редагувати дилера: {id}', 'spain' => 'Editar concesionario: {id}', 'french' => 'Modifier le concessionnaire: {id}', 'german' => 'Händler bearbeiten: {id}'],

            // Fields & form
            ['alias' => 'frontend.dealers.fields.name', 'service' => Service::Front, 'english' => 'Name', 'ukrainian' => 'Назва', 'spain' => 'Nombre', 'french' => 'Nom', 'german' => 'Name'],
            ['alias' => 'frontend.dealers.fields.country', 'service' => Service::Front, 'english' => 'Country', 'ukrainian' => 'Країна', 'spain' => 'País', 'french' => 'Pays', 'german' => 'Land'],
            ['alias' => 'frontend.dealers.fields.city', 'service' => Service::Front, 'english' => 'City', 'ukrainian' => 'Місто', 'spain' => 'Ciudad', 'french' => 'Ville', 'german' => 'Stadt'],
            ['alias' => 'frontend.dealers.fields.cars', 'service' => Service::Front, 'english' => 'Cars', 'ukrainian' => 'Авто', 'spain' => 'Coches', 'french' => 'Voitures', 'german' => 'Autos'],
            ['alias' => 'frontend.dealers.fields.employees', 'service' => Service::Front, 'english' => 'Employees', 'ukrainian' => 'Працівники', 'spain' => 'Empleados', 'french' => 'Employés', 'german' => 'Mitarbeiter'],
            ['alias' => 'frontend.dealers.fields.actions', 'service' => Service::Front, 'english' => 'Actions', 'ukrainian' => 'Дії', 'spain' => 'Acciones', 'french' => 'Actions', 'german' => 'Aktionen'],
            ['alias' => 'frontend.dealers.fields.manufacturers', 'service' => Service::Front, 'english' => 'Manufacturers', 'ukrainian' => 'Виробники', 'spain' => 'Fabricantes', 'french' => 'Fabricants', 'german' => 'Hersteller'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
