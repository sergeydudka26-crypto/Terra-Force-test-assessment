<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class ValidationSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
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
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
