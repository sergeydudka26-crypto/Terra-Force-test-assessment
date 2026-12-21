<?php

declare(strict_types=1);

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

            // Frontend toasts
            ['alias' => 'frontend.toast.created', 'service' => Service::Front, 'english' => 'Created successfully.', 'ukrainian' => 'Створено успішно.', 'spain' => 'Creado con éxito.', 'french' => 'Créé avec succès.', 'german' => 'Erfolgreich erstellt.'],
            ['alias' => 'frontend.toast.updated', 'service' => Service::Front, 'english' => 'Updated successfully.', 'ukrainian' => 'Оновлено успішно.', 'spain' => 'Actualizado con éxito.', 'french' => 'Mis à jour avec succès.', 'german' => 'Erfolgreich aktualisiert.'],
            ['alias' => 'frontend.toast.deleted', 'service' => Service::Front, 'english' => 'Deleted successfully.', 'ukrainian' => 'Видалено успішно.', 'spain' => 'Eliminado con éxito.', 'french' => 'Supprimé avec succès.', 'german' => 'Erfolgreich gelöscht.'],

            // Frontend errors
            ['alias' => 'frontend.error.not_found', 'service' => Service::Front, 'english' => 'Not found.', 'ukrainian' => 'Не знайдено.', 'spain' => 'No encontrado.', 'french' => 'Introuvable.', 'german' => 'Nicht gefunden.'],
            ['alias' => 'frontend.error.server_error', 'service' => Service::Front, 'english' => 'An error occurred.', 'ukrainian' => 'Сталася помилка.', 'spain' => 'Ocurrió un error.', 'french' => 'Une erreur est survenue.', 'german' => 'Ein Fehler ist aufgetreten.'],

            // Frontend confirm delete
            ['alias' => 'frontend.confirm.delete_car.title', 'service' => Service::Front, 'english' => 'Delete car?', 'ukrainian' => 'Видалити авто?', 'spain' => '¿Eliminar coche?', 'french' => 'Supprimer la voiture ?', 'german' => 'Auto löschen?'],
            ['alias' => 'frontend.confirm.delete_car.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this car?', 'ukrainian' => 'Ви впевнені, що хочете видалити це авто?', 'spain' => '¿Estás seguro de que quieres eliminar este coche?', 'french' => 'Êtes-vous sûr de vouloir supprimer cette voiture ?', 'german' => 'Sind Sie sicher, dass Sie dieses Auto löschen möchten?'],

            ['alias' => 'frontend.confirm.delete_dealer.title', 'service' => Service::Front, 'english' => 'Delete dealer?', 'ukrainian' => 'Видалити дилера?', 'spain' => '¿Eliminar concesionario?', 'french' => 'Supprimer le concessionnaire ?', 'german' => 'Händler löschen?'],
            ['alias' => 'frontend.confirm.delete_dealer.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this dealer?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього дилера?', 'spain' => '¿Estás seguro de que quieres eliminar este concesionario?', 'french' => 'Êtes-vous sûr de vouloir supprimer ce concessionnaire ?', 'german' => 'Sind Sie sicher, dass Sie diesen Händler löschen möchten?'],

            ['alias' => 'frontend.confirm.delete_manufacturer.title', 'service' => Service::Front, 'english' => 'Delete manufacturer?', 'ukrainian' => 'Видалити виробника?', 'spain' => '¿Eliminar fabricante?', 'french' => 'Supprimer le fabricant ?', 'german' => 'Hersteller löschen?'],
            ['alias' => 'frontend.confirm.delete_manufacturer.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this manufacturer?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього виробника?', 'spain' => '¿Estás seguro de que quieres eliminar este fabricante?', 'french' => 'Êtes-vous sûr de vouloir supprimer ce fabricant ?', 'german' => 'Sind Sie sicher, dass Sie diesen Hersteller löschen möchten?'],

            ['alias' => 'frontend.confirm.delete_employee.title', 'service' => Service::Front, 'english' => 'Delete employee?', 'ukrainian' => 'Видалити працівника?', 'spain' => '¿Eliminar empleado?', 'french' => 'Supprimer l\'employé ?', 'german' => 'Mitarbeiter löschen?'],
            ['alias' => 'frontend.confirm.delete_employee.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this employee?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього працівника?', 'spain' => '¿Estás seguro de que quieres eliminar a este empleado?', 'french' => 'Êtes-vous sûr de vouloir supprimer cet employé ?', 'german' => 'Sind Sie sicher, dass Sie diesen Mitarbeiter löschen möchten?'],

            ['alias' => 'frontend.confirm.delete_user.title', 'service' => Service::Front, 'english' => 'Delete user?', 'ukrainian' => 'Видалити користувача?', 'spain' => '¿Eliminar usuario?', 'french' => 'Supprimer l\'utilisateur ?', 'german' => 'Benutzer löschen?'],
            ['alias' => 'frontend.confirm.delete_user.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this user?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього користувача?', 'spain' => '¿Estás seguro de que quieres eliminar a este usuario?', 'french' => 'Êtes-vous sûr de vouloir supprimer cet utilisateur ?', 'german' => 'Sind Sie sicher, dass Sie diesen Benutzer löschen möchten?'],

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

            // Validation messages
            ['alias' => 'validation.required', 'service' => Service::Common, 'english' => 'The :attribute field is required.', 'ukrainian' => 'Поле :attribute обов\'язкове.', 'spain' => 'El campo :attribute es obligatorio.', 'french' => 'Le champ :attribute est requis.', 'german' => 'Das Feld :attribute ist erforderlich.'],
            ['alias' => 'validation.string', 'service' => Service::Common, 'english' => 'The :attribute must be a string.', 'ukrainian' => 'Поле :attribute має бути рядком.', 'spain' => 'El campo :attribute debe ser una cadena.', 'french' => 'Le champ :attribute doit être une chaîne.', 'german' => 'Das Feld :attribute muss ein String sein.'],
            ['alias' => 'validation.email', 'service' => Service::Common, 'english' => 'The :attribute must be a valid email address.', 'ukrainian' => 'Поле :attribute має бути дійсною адресою електронної пошти.', 'spain' => 'El campo :attribute debe ser una dirección de correo electrónico válida.', 'french' => 'Le champ :attribute doit être une adresse e-mail valide.', 'german' => 'Das Feld :attribute muss eine gültige E-Mail-Adresse sein.'],
            ['alias' => 'validation.integer', 'service' => Service::Common, 'english' => 'The :attribute must be an integer.', 'ukrainian' => 'Поле :attribute має бути цілим числом.', 'spain' => 'El campo :attribute debe ser un número entero.', 'french' => 'Le champ :attribute doit être un entier.', 'german' => 'Das Feld :attribute muss eine ganze Zahl sein.'],
            ['alias' => 'validation.numeric', 'service' => Service::Common, 'english' => 'The :attribute must be a number.', 'ukrainian' => 'Поле :attribute має бути числом.', 'spain' => 'El campo :attribute debe ser un número.', 'french' => 'Le champ :attribute doit être un nombre.', 'german' => 'Das Feld :attribute muss eine Zahl sein.'],
            ['alias' => 'validation.decimal', 'service' => Service::Common, 'english' => 'The :attribute must have :places decimal places.', 'ukrainian' => 'Поле :attribute має мати :places знаків після коми.', 'spain' => 'El campo :attribute debe tener :places decimales.', 'french' => 'Le champ :attribute doit avoir :places décimales.', 'german' => 'Das Feld :attribute muss :places Dezimalstellen haben.'],
            ['alias' => 'validation.min.string', 'service' => Service::Common, 'english' => 'The :attribute must be at least :min characters.', 'ukrainian' => 'Поле :attribute має містити принаймні :min символів.', 'spain' => 'El campo :attribute debe tener al menos :min caracteres.', 'french' => 'Le champ :attribute doit contenir au moins :min caractères.', 'german' => 'Das Feld :attribute muss mindestens :min Zeichen enthalten.'],
            ['alias' => 'validation.min.numeric', 'service' => Service::Common, 'english' => 'The :attribute must be at least :min.', 'ukrainian' => 'Поле :attribute має бути не менше :min.', 'spain' => 'El campo :attribute debe ser al menos :min.', 'french' => 'Le champ :attribute doit être d\'au moins :min.', 'german' => 'Das Feld :attribute muss mindestens :min betragen.'],
            ['alias' => 'validation.max.string', 'service' => Service::Common, 'english' => 'The :attribute must not be greater than :max characters.', 'ukrainian' => 'Поле :attribute не має перевищувати :max символів.', 'spain' => 'El campo :attribute no debe tener más de :max caracteres.', 'french' => 'Le champ :attribute ne doit pas dépasser :max caractères.', 'german' => 'Das Feld :attribute darf nicht mehr als :max Zeichen haben.'],
            ['alias' => 'validation.max.numeric', 'service' => Service::Common, 'english' => 'The :attribute must not be greater than :max.', 'ukrainian' => 'Поле :attribute не має перевищувати :max.', 'spain' => 'El campo :attribute no debe ser mayor que :max.', 'french' => 'Le champ :attribute ne doit pas dépasser :max.', 'german' => 'Das Feld :attribute darf nicht größer als :max sein.'],
            ['alias' => 'validation.date', 'service' => Service::Common, 'english' => 'The :attribute is not a valid date.', 'ukrainian' => 'Поле :attribute не є дійсною датою.', 'spain' => 'El campo :attribute no es una fecha válida.', 'french' => 'Le champ :attribute n\'est pas une date valide.', 'german' => 'Das Feld :attribute ist kein gültiges Datum.'],
            ['alias' => 'validation.after', 'service' => Service::Common, 'english' => 'The :attribute must be a date after :date.', 'ukrainian' => 'Поле :attribute має бути датою після :date.', 'spain' => 'El campo :attribute debe ser una fecha posterior a :date.', 'french' => 'Le champ :attribute doit être une date postérieure à :date.', 'german' => 'Das Feld :attribute muss ein Datum nach :date sein.'],
            ['alias' => 'validation.array', 'service' => Service::Common, 'english' => 'The :attribute must be an array.', 'ukrainian' => 'Поле :attribute має бути масивом.', 'spain' => 'El campo :attribute debe ser un array.', 'french' => 'Le champ :attribute doit être un tableau.', 'german' => 'Das Feld :attribute muss ein Array sein.'],
            ['alias' => 'validation.distinct', 'service' => Service::Common, 'english' => 'The :attribute field has a duplicate value.', 'ukrainian' => 'Поле :attribute містить дубльоване значення.', 'spain' => 'El campo :attribute tiene un valor duplicado.', 'french' => 'Le champ :attribute contient une valeur en double.', 'german' => 'Das Feld :attribute enthält einen doppelten Wert.'],
            ['alias' => 'validation.exists', 'service' => Service::Common, 'english' => 'The selected :attribute is invalid.', 'ukrainian' => 'Обране значення :attribute недійсне.', 'spain' => 'El :attribute seleccionado no es válido.', 'french' => 'Le :attribute sélectionné est invalide.', 'german' => 'Der ausgewählte Wert für :attribute ist ungültig.'],
            ['alias' => 'validation.unique', 'service' => Service::Common, 'english' => 'The :attribute has already been taken.', 'ukrainian' => 'Значення :attribute вже зайняте.', 'spain' => 'El :attribute ya está en uso.', 'french' => 'Le :attribute est déjà pris.', 'german' => 'Der Wert für :attribute ist bereits vergeben.'],
            ['alias' => 'validation.in', 'service' => Service::Common, 'english' => 'The selected :attribute is invalid.', 'ukrainian' => 'Обране значення :attribute недійсне.', 'spain' => 'El :attribute seleccionado no es válido.', 'french' => 'Le :attribute sélectionné est invalide.', 'german' => 'Der ausgewählte Wert für :attribute ist ungültig.'],

            // Frontend navbar
            ['alias' => 'frontend.navbar.home', 'service' => Service::Front, 'english' => 'Home', 'ukrainian' => 'Головна', 'spain' => 'Inicio', 'french' => 'Accueil', 'german' => 'Startseite'],
            ['alias' => 'frontend.navbar.cars', 'service' => Service::Front, 'english' => 'Cars', 'ukrainian' => 'Авто', 'spain' => 'Coches', 'french' => 'Voitures', 'german' => 'Autos'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
