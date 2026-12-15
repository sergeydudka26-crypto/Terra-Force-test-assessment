<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Database\Seeder;

class DealerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $dealers = require __DIR__.'/data/DealerData.php';

        foreach ($dealers as $dealerData) {
            $dealer = Dealer::create($dealerData);

            $manufacturers = Manufacturer::query()->inRandomOrder()->limit(3)->pluck('id');
            $dealer->manufacturers()->sync($manufacturers);
        }
    }
}
