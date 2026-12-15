<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Dealer;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employees = require __DIR__.'/data/EmployeeData.php';

        foreach ($employees as $index => $employeeData) {
            $dealerName = $employeeData['dealer_name'];
            unset($employeeData['dealer_name']);

            $dealer = Dealer::where('name', $dealerName)->first();
            $employeeData['dealer_id'] = $dealer->id;

            $employee = Employee::create($employeeData);

            // Create a user for 5% of employees (Heads of Department)
            if ($index % 40 === 0) {
                User::create([
                    'name' => $employee->first_name.' '.$employee->last_name,
                    'email' => $employee->email,
                    'password' => Hash::make('password'),
                    'employee_id' => $employee->id,
                ]);
            }
        }
    }
}
