<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class AuthSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            ['alias' => 'frontend.auth.login.title', 'service' => Service::Front, 'english' => 'Sign in', 'ukrainian' => 'Вхід', 'spain' => 'Iniciar sesión', 'french' => 'Connexion', 'german' => 'Anmelden'],
            ['alias' => 'frontend.auth.login.email', 'service' => Service::Front, 'english' => 'Email Address', 'ukrainian' => 'Електронна пошта', 'spain' => 'Dirección de correo electrónico', 'french' => 'Adresse e-mail', 'german' => 'E-Mail-Adresse'],
            ['alias' => 'frontend.auth.login.password', 'service' => Service::Front, 'english' => 'Password', 'ukrainian' => 'Пароль', 'spain' => 'Contraseña', 'french' => 'Mot de passe', 'german' => 'Passwort'],
            ['alias' => 'frontend.auth.login.submit', 'service' => Service::Front, 'english' => 'Sign in', 'ukrainian' => 'Увійти', 'spain' => 'Iniciar sesión', 'french' => 'Se connecter', 'german' => 'Anmelden'],
            ['alias' => 'frontend.error.login_failed', 'service' => Service::Front, 'english' => 'We could not sign you in. Please try again.', 'ukrainian' => 'Не вдалося увійти. Спробуйте ще раз.', 'spain' => 'No se pudo iniciar sesión. Inténtalo de nuevo.', 'french' => 'Échec de la connexion. Veuillez réessayer.', 'german' => 'Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
