<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class NavbarSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            ['alias' => 'frontend.navbar.home', 'service' => Service::Front, 'english' => 'Home', 'ukrainian' => 'Головна', 'spain' => 'Inicio', 'french' => 'Accueil', 'german' => 'Startseite'],
            ['alias' => 'frontend.navbar.cars', 'service' => Service::Front, 'english' => 'Cars', 'ukrainian' => 'Авто', 'spain' => 'Coches', 'french' => 'Voitures', 'german' => 'Autos'],
            ['alias' => 'frontend.navbar.dealers', 'service' => Service::Front, 'english' => 'Dealers', 'ukrainian' => 'Дилери', 'spain' => 'Concesionarios', 'french' => 'Concessionnaires', 'german' => 'Händler'],
            ['alias' => 'frontend.navbar.manufacturers', 'service' => Service::Front, 'english' => 'Manufacturers', 'ukrainian' => 'Виробники', 'spain' => 'Fabricantes', 'french' => 'Fabricants', 'german' => 'Hersteller'],
            ['alias' => 'frontend.navbar.employees', 'service' => Service::Front, 'english' => 'Employees', 'ukrainian' => 'Працівники', 'spain' => 'Empleados', 'french' => 'Employés', 'german' => 'Mitarbeiter'],
            ['alias' => 'frontend.navbar.sales', 'service' => Service::Front, 'english' => 'Sales', 'ukrainian' => 'Продажі', 'spain' => 'Ventas', 'french' => 'Ventes', 'german' => 'Verkäufe'],
            ['alias' => 'frontend.navbar.users', 'service' => Service::Front, 'english' => 'Users', 'ukrainian' => 'Користувачі', 'spain' => 'Usuarios', 'french' => 'Utilisateurs', 'german' => 'Benutzer'],
            ['alias' => 'frontend.navbar.translates', 'service' => Service::Front, 'english' => 'Translations', 'ukrainian' => 'Переклади', 'spain' => 'Traducciones', 'french' => 'Traductions', 'german' => 'Übersetzungen'],
            ['alias' => 'frontend.navbar.logout', 'service' => Service::Front, 'english' => 'Logout', 'ukrainian' => 'Вийти', 'spain' => 'Cerrar sesión', 'french' => 'Déconnexion', 'german' => 'Abmelden'],
            ['alias' => 'frontend.navbar.user', 'service' => Service::Front, 'english' => 'User', 'ukrainian' => 'Користувач', 'spain' => 'Usuario', 'french' => 'Utilisateur', 'german' => 'Benutzer'],
            ['alias' => 'frontend.navbar.language', 'service' => Service::Front, 'english' => 'Language', 'ukrainian' => 'Мова', 'spain' => 'Idioma', 'french' => 'Langue', 'german' => 'Sprache'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
