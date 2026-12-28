<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Confirm delete
            ['alias' => 'frontend.confirm.delete_user.title', 'service' => Service::Front, 'english' => 'Delete', 'ukrainian' => 'Видалити', 'spain' => 'Eliminar', 'french' => 'Supprimer', 'german' => 'Löschen'],
            ['alias' => 'frontend.confirm.delete_user.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this user?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього користувача?', 'spain' => '¿Estás seguro de que quieres eliminar a este usuario?', 'french' => 'Êtes-vous sûr de vouloir supprimer cet utilisateur ?', 'german' => 'Sind Sie sicher, dass Sie diesen Benutzer löschen möchten?'],

            // Pages & titles
            ['alias' => 'frontend.users.title', 'service' => Service::Front, 'english' => 'Users', 'ukrainian' => 'Користувачі', 'spain' => 'Usuarios', 'french' => 'Utilisateurs', 'german' => 'Benutzer'],
            ['alias' => 'frontend.users.list', 'service' => Service::Front, 'english' => 'Users', 'ukrainian' => 'Користувачі', 'spain' => 'Usuarios', 'french' => 'Utilisateurs', 'german' => 'Benutzer'],
            ['alias' => 'frontend.users.create', 'service' => Service::Front, 'english' => 'Create User', 'ukrainian' => 'Створити користувача', 'spain' => 'Crear usuario', 'french' => 'Créer un utilisateur', 'german' => 'Benutzer erstellen'],
            ['alias' => 'frontend.users.edit', 'service' => Service::Front, 'english' => 'Edit User', 'ukrainian' => 'Редагувати користувача', 'spain' => 'Editar usuario', 'french' => 'Modifier l\'utilisateur', 'german' => 'Benutzer bearbeiten'],
            ['alias' => 'frontend.users.page.list', 'service' => Service::Front, 'english' => 'Users', 'ukrainian' => 'Користувачі', 'spain' => 'Usuarios', 'french' => 'Utilisateurs', 'german' => 'Benutzer'],
            ['alias' => 'frontend.users.page.create', 'service' => Service::Front, 'english' => 'Create User', 'ukrainian' => 'Створити користувача', 'spain' => 'Crear usuario', 'french' => 'Créer un utilisateur', 'german' => 'Benutzer erstellen'],
            ['alias' => 'frontend.users.page.update', 'service' => Service::Front, 'english' => 'Update User: {id}', 'ukrainian' => 'Оновити користувача: {id}', 'spain' => 'Actualizar usuario: {id}', 'french' => 'Mettre à jour l\'utilisateur: {id}', 'german' => 'Benutzer aktualisieren: {id}'],

            // Fields & form
            ['alias' => 'frontend.users.fields.name', 'service' => Service::Front, 'english' => 'Name', 'ukrainian' => 'Ім\'я', 'spain' => 'Nombre', 'french' => 'Nom', 'german' => 'Name'],
            ['alias' => 'frontend.users.fields.email', 'service' => Service::Front, 'english' => 'Email', 'ukrainian' => 'Email', 'spain' => 'Correo electrónico', 'french' => 'E-mail', 'german' => 'E-Mail'],
            ['alias' => 'frontend.users.fields.employee', 'service' => Service::Front, 'english' => 'Employee', 'ukrainian' => 'Працівник', 'spain' => 'Empleado', 'french' => 'Employé', 'german' => 'Mitarbeiter'],
            ['alias' => 'frontend.users.fields.created_at', 'service' => Service::Front, 'english' => 'Created At', 'ukrainian' => 'Створено', 'spain' => 'Creado el', 'french' => 'Créé le', 'german' => 'Erstellt am'],
            ['alias' => 'frontend.users.fields.updated_at', 'service' => Service::Front, 'english' => 'Updated At', 'ukrainian' => 'Оновлено', 'spain' => 'Actualizado el', 'french' => 'Mis à jour le', 'german' => 'Aktualisiert am'],
            ['alias' => 'frontend.users.fields.actions', 'service' => Service::Front, 'english' => 'Actions', 'ukrainian' => 'Дії', 'spain' => 'Acciones', 'french' => 'Actions', 'german' => 'Aktionen'],
            ['alias' => 'frontend.users.fields.password', 'service' => Service::Front, 'english' => 'Password', 'ukrainian' => 'Пароль', 'spain' => 'Contraseña', 'french' => 'Mot de passe', 'german' => 'Passwort'],
            ['alias' => 'frontend.users.fields.confirm_password', 'service' => Service::Front, 'english' => 'Confirm Password', 'ukrainian' => 'Підтвердити пароль', 'spain' => 'Confirmar contraseña', 'french' => 'Confirmer le mot de passe', 'german' => 'Passwort bestätigen'],

            // Legacy form aliases (kept for compatibility)
            ['alias' => 'frontend.users.form.name', 'service' => Service::Front, 'english' => 'Name', 'ukrainian' => 'Ім\'я', 'spain' => 'Nombre', 'french' => 'Nom', 'german' => 'Name'],
            ['alias' => 'frontend.users.form.email', 'service' => Service::Front, 'english' => 'Email', 'ukrainian' => 'Email', 'spain' => 'Correo electrónico', 'french' => 'E-mail', 'german' => 'E-Mail'],
            ['alias' => 'frontend.users.form.password', 'service' => Service::Front, 'english' => 'Password', 'ukrainian' => 'Пароль', 'spain' => 'Contraseña', 'french' => 'Mot de passe', 'german' => 'Passwort'],
            ['alias' => 'frontend.users.form.new_password', 'service' => Service::Front, 'english' => 'New Password', 'ukrainian' => 'Новий пароль', 'spain' => 'Nueva contraseña', 'french' => 'Nouveau mot de passe', 'german' => 'Neues Passwort'],
            ['alias' => 'frontend.users.form.confirm_password', 'service' => Service::Front, 'english' => 'Confirm Password', 'ukrainian' => 'Підтвердити пароль', 'spain' => 'Confirmar contraseña', 'french' => 'Confirmer le mot de passe', 'german' => 'Passwort bestätigen'],
            ['alias' => 'frontend.users.form.employee', 'service' => Service::Front, 'english' => 'Employee', 'ukrainian' => 'Працівник', 'spain' => 'Empleado', 'french' => 'Employé', 'german' => 'Mitarbeiter'],
            ['alias' => 'frontend.users.form.no_employee', 'service' => Service::Front, 'english' => 'No employee', 'ukrainian' => 'Без працівника', 'spain' => 'Sin empleado', 'french' => 'Aucun employé', 'german' => 'Kein Mitarbeiter'],
            ['alias' => 'frontend.users.form.generate_password', 'service' => Service::Front, 'english' => 'Generate password', 'ukrainian' => 'Згенерувати пароль', 'spain' => 'Generar contraseña', 'french' => 'Générer un mot de passe', 'german' => 'Passwort generieren'],
            ['alias' => 'frontend.users.form.password_strength', 'service' => Service::Front, 'english' => 'Password strength', 'ukrainian' => 'Надійність пароля', 'spain' => 'Seguridad de la contraseña', 'french' => 'Robustesse du mot de passe', 'german' => 'Passwortstärke'],
            ['alias' => 'frontend.users.form.password_mismatch', 'service' => Service::Front, 'english' => 'Passwords do not match.', 'ukrainian' => 'Паролі не збігаються.', 'spain' => 'Las contraseñas no coinciden.', 'french' => 'Les mots de passe ne correspondent pas.', 'german' => 'Passwörter stimmen nicht überein.'],

            // Datagrid headers (kept for compatibility with existing aliases)
            ['alias' => 'frontend.datagrid.header.id', 'service' => Service::Front, 'english' => 'ID', 'ukrainian' => 'ID', 'spain' => 'ID', 'french' => 'ID', 'german' => 'ID'],
            ['alias' => 'frontend.datagrid.header.name', 'service' => Service::Front, 'english' => 'Name', 'ukrainian' => 'Ім\'я', 'spain' => 'Nombre', 'french' => 'Nom', 'german' => 'Name'],
            ['alias' => 'frontend.datagrid.header.email', 'service' => Service::Front, 'english' => 'Email', 'ukrainian' => 'Email', 'spain' => 'Correo electrónico', 'french' => 'E-mail', 'german' => 'E-Mail'],
            ['alias' => 'frontend.datagrid.header.employee_id', 'service' => Service::Front, 'english' => 'Employee ID', 'ukrainian' => 'ID працівника', 'spain' => 'ID de empleado', 'french' => 'ID employé', 'german' => 'Mitarbeiter-ID'],
            ['alias' => 'frontend.datagrid.header.color', 'service' => Service::Front, 'english' => 'Color', 'ukrainian' => 'Колір', 'spain' => 'Color', 'french' => 'Couleur', 'german' => 'Farbe'],
            ['alias' => 'frontend.datagrid.header.vin', 'service' => Service::Front, 'english' => 'VIN', 'ukrainian' => 'VIN', 'spain' => 'VIN', 'french' => 'VIN', 'german' => 'FIN'],
            ['alias' => 'frontend.datagrid.header.created_at', 'service' => Service::Front, 'english' => 'Created At', 'ukrainian' => 'Створено', 'spain' => 'Creado el', 'french' => 'Créé le', 'german' => 'Erstellt am'],
            ['alias' => 'frontend.datagrid.header.updated_at', 'service' => Service::Front, 'english' => 'Updated At', 'ukrainian' => 'Оновлено', 'spain' => 'Actualizado el', 'french' => 'Mis à jour le', 'german' => 'Aktualisiert am'],
            ['alias' => 'frontend.datagrid.header.actions', 'service' => Service::Front, 'english' => 'Actions', 'ukrainian' => 'Дії', 'spain' => 'Acciones', 'french' => 'Actions', 'german' => 'Aktionen'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
