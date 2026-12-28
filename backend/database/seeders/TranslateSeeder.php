<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\Service;
use App\Models\Translate;
use Database\Seeders\Translate\AuthSeeder;
use Database\Seeders\Translate\ButtonSeeder;
use Database\Seeders\Translate\CarSeeder;
use Database\Seeders\Translate\CommonSeeder;
use Database\Seeders\Translate\DealerSeeder;
use Database\Seeders\Translate\EmployeeSeeder;
use Database\Seeders\Translate\EnumSeeder;
use Database\Seeders\Translate\ManufacturerSeeder;
use Database\Seeders\Translate\NavbarSeeder;
use Database\Seeders\Translate\SaleSeeder;
use Database\Seeders\Translate\ToastSeeder;
use Database\Seeders\Translate\UserSeeder;
use Database\Seeders\Translate\ValidationSeeder;
use Illuminate\Database\Seeder;

class TranslateSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AuthSeeder::class,
            EnumSeeder::class,
            CommonSeeder::class,
            ToastSeeder::class,
            NavbarSeeder::class,
            ValidationSeeder::class,
            CarSeeder::class,
            DealerSeeder::class,
            ManufacturerSeeder::class,
            EmployeeSeeder::class,
            SaleSeeder::class,
            UserSeeder::class,
            ButtonSeeder::class,
        ]);

        $translates = [
            ['alias' => 'frontend.error.not_found', 'service' => Service::Front, 'english' => 'Not found.', 'ukrainian' => 'Не знайдено.', 'spain' => 'No encontrado.', 'french' => 'Introuvable.', 'german' => 'Nicht gefunden.'],
            ['alias' => 'frontend.error.server_error', 'service' => Service::Front, 'english' => 'An error occurred.', 'ukrainian' => 'Сталася помилка.', 'spain' => 'Ocurrió un error.', 'french' => 'Une erreur est survenue.', 'german' => 'Ein Fehler ist aufgetreten.'],
            ['alias' => 'frontend.translates.page.list', 'service' => Service::Front, 'english' => 'Translations', 'ukrainian' => 'Переклади', 'spain' => 'Traducciones', 'french' => 'Traductions', 'german' => 'Übersetzungen'],

            // Backend errors
            ['alias' => 'backend.error.cannot_delete_with_relations', 'service' => Service::Back, 'english' => 'You can\'t delete entity with relations.', 'ukrainian' => 'Не можна видалити сутність з зв\'язками.', 'spain' => 'No se puede eliminar la entidad con relaciones.', 'french' => 'Vous ne pouvez pas supprimer cette entité avec des relations.', 'german' => 'Entität mit Beziehungen kann nicht gelöscht werden.'],
            ['alias' => 'backend.error.cannot_delete_employee_linked', 'service' => Service::Back, 'english' => 'You can\'t delete an employee linked to a user.', 'ukrainian' => 'Не можна видалити працівника, пов\'язаного з користувачем.', 'spain' => 'No se puede eliminar un empleado vinculado a un usuario.', 'french' => 'Vous ne pouvez pas supprimer un employé lié à un utilisateur.', 'german' => 'Mitarbeiter mit verknüpftem Benutzer kann nicht gelöscht werden.'],
            ['alias' => 'backend.error.cannot_delete_self', 'service' => Service::Back, 'english' => 'Cannot delete yourself.', 'ukrainian' => 'Не можна видалити себе.', 'spain' => 'No puedes eliminarte a ti mismo.', 'french' => 'Vous ne pouvez pas vous supprimer vous-même.', 'german' => 'Sie können sich selbst nicht löschen.'],

            // Backend auth
            ['alias' => 'backend.auth.login_success', 'service' => Service::Back, 'english' => 'Login successful', 'ukrainian' => 'Вхід виконано успішно', 'spain' => 'Inicio de sesión exitoso', 'french' => 'Connexion réussie', 'german' => 'Anmeldung erfolgreich'],
            ['alias' => 'backend.auth.logged_out', 'service' => Service::Back, 'english' => 'Logged out successfully', 'ukrainian' => 'Вихід виконано успішно', 'spain' => 'Sesión cerrada correctamente', 'french' => 'Déconnexion réussie', 'german' => 'Erfolgreich abgemeldet'],

            // Auth
            ['alias' => 'auth.failed', 'service' => Service::Back, 'english' => 'These credentials do not match our records.', 'ukrainian' => 'Вказані облікові дані не вірні.', 'spain' => 'Estas credenciales no coinciden con nuestros registros.', 'french' => 'Ces identifiants ne correspondent pas à nos enregistrements.', 'german' => 'Diese Anmeldeinformationen stimmen nicht mit unseren Aufzeichnungen überein.'],
            ['alias' => 'auth.throttle', 'service' => Service::Back, 'english' => 'Too many login attempts. Please try again in :seconds seconds.', 'ukrainian' => 'Занадто багато спроб входу. Спробуйте знову через :seconds сек.', 'spain' => 'Demasiados intentos de inicio de sesión. Vuelve a intentarlo en :seconds segundos.', 'french' => 'Trop de tentatives de connexion. Veuillez réessayer dans :seconds secondes.', 'german' => 'Zu viele Anmeldeversuche. Bitte versuchen Sie es in :seconds Sekunden erneut.'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
