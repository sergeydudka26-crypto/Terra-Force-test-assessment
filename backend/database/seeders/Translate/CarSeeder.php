<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Errors
            ['alias' => 'frontend.cars.error.delete', 'service' => Service::Front, 'english' => "Can't delete car! Maybe it has relations.", 'ukrainian' => "Не можна видалити авто! Можливо, у нього є зв'язки.", 'spain' => 'No se puede eliminar el coche! Puede que tenga relaciones.', 'french' => 'Impossible de supprimer la voiture ! Elle a peut-être des relations.', 'german' => 'Auto kann nicht gelöscht werden! Möglicherweise hat es Beziehungen.'],

            // Confirm delete
            ['alias' => 'frontend.confirm.delete_car.title', 'service' => Service::Front, 'english' => 'Delete car?', 'ukrainian' => 'Видалити авто?', 'spain' => '¿Eliminar coche?', 'french' => 'Supprimer la voiture ?', 'german' => 'Auto löschen?'],
            ['alias' => 'frontend.confirm.delete_car.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this car?', 'ukrainian' => 'Ви впевнені, що хочете видалити це авто?', 'spain' => '¿Estás seguro de que quieres eliminar este coche?', 'french' => 'Êtes-vous sûr de vouloir supprimer cette voiture ?', 'german' => 'Sind Sie sicher, dass Sie dieses Auto löschen möchten?'],

            // Pages & titles
            ['alias' => 'frontend.cars.page.list', 'service' => Service::Front, 'english' => 'Cars', 'ukrainian' => 'Авто', 'spain' => 'Coches', 'french' => 'Voitures', 'german' => 'Autos'],
            ['alias' => 'frontend.cars.page.create', 'service' => Service::Front, 'english' => 'Create Car', 'ukrainian' => 'Створити авто', 'spain' => 'Crear coche', 'french' => 'Créer une voiture', 'german' => 'Auto erstellen'],
            ['alias' => 'frontend.cars.page.edit', 'service' => Service::Front, 'english' => 'Edit Car: {id}', 'ukrainian' => 'Редагувати авто: {id}', 'spain' => 'Editar coche: {id}', 'french' => 'Modifier la voiture: {id}', 'german' => 'Auto bearbeiten: {id}'],

            // Fields & form
            ['alias' => 'frontend.cars.fields.model', 'service' => Service::Front, 'english' => 'Model', 'ukrainian' => 'Модель', 'spain' => 'Modelo', 'french' => 'Modèle', 'german' => 'Modell'],
            ['alias' => 'frontend.cars.fields.color', 'service' => Service::Front, 'english' => 'Color', 'ukrainian' => 'Колір', 'spain' => 'Color', 'french' => 'Couleur', 'german' => 'Farbe'],
            ['alias' => 'frontend.cars.fields.VIN', 'service' => Service::Front, 'english' => 'VIN', 'ukrainian' => 'VIN', 'spain' => 'VIN', 'french' => 'VIN', 'german' => 'FIN'],
            ['alias' => 'frontend.cars.fields.body_type', 'service' => Service::Front, 'english' => 'Body Type', 'ukrainian' => 'Тип кузова', 'spain' => 'Tipo de carrocería', 'french' => 'Type de carrosserie', 'german' => 'Karosserieform'],
            ['alias' => 'frontend.cars.fields.condition', 'service' => Service::Front, 'english' => 'Condition', 'ukrainian' => 'Стан', 'spain' => 'Estado', 'french' => 'État', 'german' => 'Zustand'],
            ['alias' => 'frontend.cars.fields.drive_type', 'service' => Service::Front, 'english' => 'Drive Type', 'ukrainian' => 'Привід', 'spain' => 'Tracción', 'french' => 'Transmission', 'german' => 'Antrieb'],
            ['alias' => 'frontend.cars.fields.engine_volume', 'service' => Service::Front, 'english' => 'Engine Volume', 'ukrainian' => "Об'єм двигуна", 'spain' => 'Cilindrada', 'french' => 'Cylindrée', 'german' => 'Hubraum'],
            ['alias' => 'frontend.cars.fields.fuel_type', 'service' => Service::Front, 'english' => 'Fuel Type', 'ukrainian' => 'Тип палива', 'spain' => 'Tipo de combustible', 'french' => 'Type de carburant', 'german' => 'Kraftstoffart'],
            ['alias' => 'frontend.cars.fields.transmission', 'service' => Service::Front, 'english' => 'Transmission', 'ukrainian' => 'Коробка передач', 'spain' => 'Transmisión', 'french' => 'Boîte de vitesses', 'german' => 'Getriebe'],
            ['alias' => 'frontend.cars.fields.trim_level', 'service' => Service::Front, 'english' => 'Trim Level', 'ukrainian' => 'Комплектація', 'spain' => 'Acabado', 'french' => 'Finition', 'german' => 'Ausstattungslinie'],
            ['alias' => 'frontend.cars.fields.manufacturer', 'service' => Service::Front, 'english' => 'Manufacturer', 'ukrainian' => 'Виробник', 'spain' => 'Fabricante', 'french' => 'Fabricant', 'german' => 'Hersteller'],
            ['alias' => 'frontend.cars.fields.dealer', 'service' => Service::Front, 'english' => 'Dealer', 'ukrainian' => 'Дилер', 'spain' => 'Concesionario', 'french' => 'Concessionnaire', 'german' => 'Händler'],
            ['alias' => 'frontend.cars.fields.year', 'service' => Service::Front, 'english' => 'Year', 'ukrainian' => 'Рік', 'spain' => 'Año', 'french' => 'Année', 'german' => 'Jahr'],
            ['alias' => 'frontend.cars.fields.price', 'service' => Service::Front, 'english' => 'Price (USD)', 'ukrainian' => 'Ціна (USD)', 'spain' => 'Precio (USD)', 'french' => 'Prix (USD)', 'german' => 'Preis (USD)'],
            ['alias' => 'frontend.cars.fields.status', 'service' => Service::Front, 'english' => 'Status', 'ukrainian' => 'Статус', 'spain' => 'Estado', 'french' => 'Statut', 'german' => 'Status'],
            ['alias' => 'frontend.cars.fields.actions', 'service' => Service::Front, 'english' => 'Actions', 'ukrainian' => 'Дії', 'spain' => 'Acciones', 'french' => 'Actions', 'german' => 'Aktionen'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
