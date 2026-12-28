<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // Confirm delete
            ['alias' => 'frontend.confirm.delete_employee.title', 'service' => Service::Front, 'english' => 'Delete employee?', 'ukrainian' => 'Видалити працівника?', 'spain' => '¿Eliminar empleado?', 'french' => 'Supprimer l\'employé ?', 'german' => 'Mitarbeiter löschen?'],
            ['alias' => 'frontend.confirm.delete_employee.message', 'service' => Service::Front, 'english' => 'Are you sure you want to delete this employee?', 'ukrainian' => 'Ви впевнені, що хочете видалити цього працівника?', 'spain' => '¿Estás seguro de que quieres eliminar a este empleado?', 'french' => 'Êtes-vous sûr de vouloir supprimer cet employé ?', 'german' => 'Sind Sie sicher, dass Sie diesen Mitarbeiter löschen möchten?'],

            // Pages & titles
            ['alias' => 'frontend.employees.page.list', 'service' => Service::Front, 'english' => 'Employees', 'ukrainian' => 'Працівники', 'spain' => 'Empleados', 'french' => 'Employés', 'german' => 'Mitarbeiter'],
            ['alias' => 'frontend.employees.page.create', 'service' => Service::Front, 'english' => 'Create Employee', 'ukrainian' => 'Створити працівника', 'spain' => 'Crear empleado', 'french' => 'Créer un employé', 'german' => 'Mitarbeiter erstellen'],
            ['alias' => 'frontend.employees.page.edit', 'service' => Service::Front, 'english' => 'Edit Employee: {id}', 'ukrainian' => 'Редагувати працівника: {id}', 'spain' => 'Editar empleado: {id}', 'french' => 'Modifier l\'employé: {id}', 'german' => 'Mitarbeiter bearbeiten: {id}'],

            // Fields & form
            ['alias' => 'frontend.employees.fields.first_name', 'service' => Service::Front, 'english' => 'First Name', 'ukrainian' => 'Ім\'я', 'spain' => 'Nombre', 'french' => 'Prénom', 'german' => 'Vorname'],
            ['alias' => 'frontend.employees.fields.last_name', 'service' => Service::Front, 'english' => 'Last Name', 'ukrainian' => 'Прізвище', 'spain' => 'Apellido', 'french' => 'Nom', 'german' => 'Nachname'],
            ['alias' => 'frontend.employees.fields.email', 'service' => Service::Front, 'english' => 'Email', 'ukrainian' => 'Email', 'spain' => 'Correo electrónico', 'french' => 'E-mail', 'german' => 'E-Mail'],
            ['alias' => 'frontend.employees.fields.dealer', 'service' => Service::Front, 'english' => 'Dealer', 'ukrainian' => 'Дилер', 'spain' => 'Concesionario', 'french' => 'Concessionnaire', 'german' => 'Händler'],
            ['alias' => 'frontend.employees.fields.status', 'service' => Service::Front, 'english' => 'Status', 'ukrainian' => 'Статус', 'spain' => 'Estado', 'french' => 'Statut', 'german' => 'Status'],
            ['alias' => 'frontend.employees.fields.actions', 'service' => Service::Front, 'english' => 'Actions', 'ukrainian' => 'Дії', 'spain' => 'Acciones', 'french' => 'Actions', 'german' => 'Aktionen'],
            ['alias' => 'frontend.employees.fields.phone', 'service' => Service::Front, 'english' => 'Phone', 'ukrainian' => 'Телефон', 'spain' => 'Teléfono', 'french' => 'Téléphone', 'german' => 'Telefon'],
            ['alias' => 'frontend.employees.fields.position', 'service' => Service::Front, 'english' => 'Position', 'ukrainian' => 'Посада', 'spain' => 'Puesto', 'french' => 'Poste', 'german' => 'Position'],
            ['alias' => 'frontend.employees.fields.department', 'service' => Service::Front, 'english' => 'Department', 'ukrainian' => 'Відділ', 'spain' => 'Departamento', 'french' => 'Département', 'german' => 'Abteilung'],
            ['alias' => 'frontend.employees.fields.salary', 'service' => Service::Front, 'english' => 'Salary', 'ukrainian' => 'Зарплата', 'spain' => 'Salario', 'french' => 'Salaire', 'german' => 'Gehalt'],
            ['alias' => 'frontend.employees.fields.hire_date', 'service' => Service::Front, 'english' => 'Hire Date', 'ukrainian' => 'Дата найму', 'spain' => 'Fecha de contratación', 'french' => 'Date d\'embauche', 'german' => 'Einstellungsdatum'],
            ['alias' => 'frontend.employees.fields.fire_date', 'service' => Service::Front, 'english' => 'Fire Date', 'ukrainian' => 'Дата звільнення', 'spain' => 'Fecha de baja', 'french' => 'Date de départ', 'german' => 'Austrittsdatum'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
