<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class SaleSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Confirm delete
            ['alias' => 'frontend.confirm.delete_sale.title', 'service' => Service::Front, 'english' => 'Delete sale?', 'ukrainian' => 'Видалити продаж?', 'spain' => '¿Eliminar venta?', 'french' => 'Supprimer la vente ?', 'german' => 'Verkauf löschen?'],
            ['alias' => 'frontend.confirm.delete_sale.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this sale?', 'ukrainian' => 'Ви впевнені, що хочете видалити цей продаж?', 'spain' => '¿Estás seguro de que quieres eliminar esta venta?', 'french' => 'Êtes-vous sûr de vouloir supprimer cette vente ?', 'german' => 'Sind Sie sicher, dass Sie diesen Verkauf löschen möchten?'],

            // Pages & titles
            ['alias' => 'frontend.sales.page.list', 'service' => Service::Front, 'english' => 'Sales', 'ukrainian' => 'Продажі', 'spain' => 'Ventas', 'french' => 'Ventes', 'german' => 'Verkäufe'],
            ['alias' => 'frontend.sales.page.create', 'service' => Service::Front, 'english' => 'Create Sale', 'ukrainian' => 'Створити продаж', 'spain' => 'Crear venta', 'french' => 'Créer une vente', 'german' => 'Verkauf erstellen'],
            ['alias' => 'frontend.sales.page.edit', 'service' => Service::Front, 'english' => 'Edit Sale', 'ukrainian' => 'Редагувати продаж', 'spain' => 'Editar venta', 'french' => 'Modifier la vente', 'german' => 'Verkauf bearbeiten'],

            // Fields & form
            ['alias' => 'frontend.sales.fields.car', 'service' => Service::Front, 'english' => 'Car', 'ukrainian' => 'Авто', 'spain' => 'Coche', 'french' => 'Voiture', 'german' => 'Auto'],
            ['alias' => 'frontend.sales.fields.dealer', 'service' => Service::Front, 'english' => 'Dealer', 'ukrainian' => 'Дилер', 'spain' => 'Concesionario', 'french' => 'Concessionnaire', 'german' => 'Händler'],
            ['alias' => 'frontend.sales.fields.employee', 'service' => Service::Front, 'english' => 'Employee', 'ukrainian' => 'Працівник', 'spain' => 'Empleado', 'french' => 'Employé', 'german' => 'Mitarbeiter'],
            ['alias' => 'frontend.sales.fields.list_price', 'service' => Service::Front, 'english' => 'List Price', 'ukrainian' => 'Ціна за прайсом', 'spain' => 'Precio de lista', 'french' => 'Prix catalogue', 'german' => 'Listenpreis'],
            ['alias' => 'frontend.sales.fields.sold_price', 'service' => Service::Front, 'english' => 'Sold Price', 'ukrainian' => 'Ціна продажу', 'spain' => 'Precio de venta', 'french' => 'Prix de vente', 'german' => 'Verkaufspreis'],
            ['alias' => 'frontend.sales.fields.sold_date', 'service' => Service::Front, 'english' => 'Sold Date', 'ukrainian' => 'Дата продажу', 'spain' => 'Fecha de venta', 'french' => 'Date de vente', 'german' => 'Verkaufsdatum'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
