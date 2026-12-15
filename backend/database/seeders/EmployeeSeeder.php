<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Dealer;
use App\Models\Employee;
use App\Models\Manufacturer;
use App\Models\User;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        $dealers = Dealer::all();

        for ($i = 0; $i < 200; $i++) {
            $isFired = $i < 20;
            $dealer = $dealers->random();

            $employee = Employee::create([
                'first_name' => $faker->firstName,
                'last_name' => $faker->lastName,
                'email' => $faker->unique()->safeEmail,
                'phone' => $faker->phoneNumber,
                'status' => $isFired ? 'inactive' : 'active',
                'salary' => $faker->randomFloat(2, 3000, 10000),
                'dealer_id' => $dealer->id,
                'position' => $faker->jobTitle,
                'hire_date' => $faker->date(),
                'fired_date' => $isFired ? $faker->date() : null,
                'department' => $faker->randomElement(['Engineering', 'Sales', 'Marketing', 'HR', 'Support']),
                'address' => $faker->address,
            ]);

            // Create a user for 5% of employees (Heads of Department)
            if ($i % 40 === 0) {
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
