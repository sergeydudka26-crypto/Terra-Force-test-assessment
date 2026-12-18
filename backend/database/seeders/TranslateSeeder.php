<?php

namespace Database\Seeders;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class TranslateSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Common - Enums
            ['alias' => 'enum.body_type.sedan', 'service' => Service::Common, 'english' => 'Sedan', 'ukrainian' => 'Седан', 'spain' => 'Sedán', 'french' => 'Berline', 'german' => 'Limousine'],
            ['alias' => 'enum.body_type.hatchback', 'service' => Service::Common, 'english' => 'Hatchback', 'ukrainian' => 'Хетчбек', 'spain' => 'Hatchback', 'french' => 'Hayon', 'german' => 'Schrägheck'],
            ['alias' => 'enum.car_status.in_transit', 'service' => Service::Common, 'english' => 'In Transit', 'ukrainian' => 'В дорозі', 'spain' => 'En tránsito', 'french' => 'En transit', 'german' => 'Unterwegs'],
            ['alias' => 'enum.car_status.in_stock', 'service' => Service::Common, 'english' => 'In Stock', 'ukrainian' => 'В наявності', 'spain' => 'En stock', 'french' => 'En stock', 'german' => 'Auf Lager'],
            ['alias' => 'enum.car_condition.new', 'service' => Service::Common, 'english' => 'New', 'ukrainian' => 'Новий', 'spain' => 'Nuevo', 'french' => 'Neuf', 'german' => 'Neu'],
            ['alias' => 'enum.car_condition.used', 'service' => Service::Common, 'english' => 'Used', 'ukrainian' => 'Вживаний', 'spain' => 'Usado', 'french' => 'Occasion', 'german' => 'Gebraucht'],
            
            ['alias' => 'common.yes', 'service' => Service::Common, 'english' => 'Yes', 'ukrainian' => 'Так', 'spain' => 'Sí', 'french' => 'Oui', 'german' => 'Ja'],
            ['alias' => 'common.no', 'service' => Service::Common, 'english' => 'No', 'ukrainian' => 'Ні', 'spain' => 'No', 'french' => 'Non', 'german' => 'Nein'],
            
            // Backend
            ['alias' => 'backend.auth.login_success', 'service' => Service::Back, 'english' => 'Login successful', 'ukrainian' => 'Вхід виконано успішно', 'spain' => 'Inicio de sesión exitoso', 'french' => 'Connexion réussie', 'german' => 'Anmeldung erfolgreich'],
            
            // Frontend
            ['alias' => 'frontend.navbar.home', 'service' => Service::Front, 'english' => 'Home', 'ukrainian' => 'Головна', 'spain' => 'Inicio', 'french' => 'Accueil', 'german' => 'Startseite'],
            ['alias' => 'frontend.navbar.cars', 'service' => Service::Front, 'english' => 'Cars', 'ukrainian' => 'Авто', 'spain' => 'Coches', 'french' => 'Voitures', 'german' => 'Autos'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
