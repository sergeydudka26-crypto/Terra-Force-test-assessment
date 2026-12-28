<?php

declare(strict_types=1);

namespace Database\Seeders\Translate;

use App\Enums\Service;
use App\Models\Translate;
use Illuminate\Database\Seeder;

class EnumSeeder extends Seeder
{
    public function run(): void
    {
        $translates = [
            // BodyType
            ['alias' => 'enum.body_type.sedan', 'service' => Service::Common, 'english' => 'Sedan', 'ukrainian' => 'Седан', 'spain' => 'Sedán', 'french' => 'Berline', 'german' => 'Limousine'],
            ['alias' => 'enum.body_type.hatchback', 'service' => Service::Common, 'english' => 'Hatchback', 'ukrainian' => 'Хетчбек', 'spain' => 'Hatchback', 'french' => 'Hayon', 'german' => 'Schrägheck'],
            ['alias' => 'enum.body_type.liftback', 'service' => Service::Common, 'english' => 'Liftback', 'ukrainian' => 'Ліфтбек', 'spain' => 'Liftback', 'french' => 'Hayon relevable', 'german' => 'Liftback'],
            ['alias' => 'enum.body_type.wagon', 'service' => Service::Common, 'english' => 'Wagon', 'ukrainian' => 'Універсал', 'spain' => 'Familiar', 'french' => 'Break', 'german' => 'Kombi'],
            ['alias' => 'enum.body_type.coupe', 'service' => Service::Common, 'english' => 'Coupe', 'ukrainian' => 'Купе', 'spain' => 'Coupé', 'french' => 'Coupé', 'german' => 'Coupé'],
            ['alias' => 'enum.body_type.convertible', 'service' => Service::Common, 'english' => 'Convertible', 'ukrainian' => 'Кабріолет', 'spain' => 'Descapotable', 'french' => 'Cabriolet', 'german' => 'Cabriolet'],
            ['alias' => 'enum.body_type.suv', 'service' => Service::Common, 'english' => 'SUV', 'ukrainian' => 'Позашляховик', 'spain' => 'SUV', 'french' => 'SUV', 'german' => 'SUV'],
            ['alias' => 'enum.body_type.crossover', 'service' => Service::Common, 'english' => 'Crossover', 'ukrainian' => 'Кросовер', 'spain' => 'Crossover', 'french' => 'Crossover', 'german' => 'Crossover'],
            ['alias' => 'enum.body_type.minivan', 'service' => Service::Common, 'english' => 'Minivan', 'ukrainian' => 'Мінівен', 'spain' => 'Monovolumen', 'french' => 'Monospace', 'german' => 'Van'],
            ['alias' => 'enum.body_type.pickup', 'service' => Service::Common, 'english' => 'Pickup', 'ukrainian' => 'Пікап', 'spain' => 'Pickup', 'french' => 'Pick-up', 'german' => 'Pickup'],
            ['alias' => 'enum.body_type.van', 'service' => Service::Common, 'english' => 'Van', 'ukrainian' => 'Фургон', 'spain' => 'Furgoneta', 'french' => 'Fourgon', 'german' => 'Transporter'],

            // CarCondition
            ['alias' => 'enum.car_condition.new', 'service' => Service::Common, 'english' => 'New', 'ukrainian' => 'Новий', 'spain' => 'Nuevo', 'french' => 'Neuf', 'german' => 'Neu'],
            ['alias' => 'enum.car_condition.used', 'service' => Service::Common, 'english' => 'Used', 'ukrainian' => 'Вживаний', 'spain' => 'Usado', 'french' => 'Occasion', 'german' => 'Gebraucht'],
            ['alias' => 'enum.car_condition.refurbished', 'service' => Service::Common, 'english' => 'Refurbished', 'ukrainian' => 'Відновлений', 'spain' => 'Reacondicionado', 'french' => 'Reconditionné', 'german' => 'Generalüberholt'],

            // CarStatus
            ['alias' => 'enum.car_status.in_transit', 'service' => Service::Common, 'english' => 'In Transit', 'ukrainian' => 'В дорозі', 'spain' => 'En tránsito', 'french' => 'En transit', 'german' => 'Unterwegs'],
            ['alias' => 'enum.car_status.in_stock', 'service' => Service::Common, 'english' => 'In Stock', 'ukrainian' => 'В наявності', 'spain' => 'En stock', 'french' => 'En stock', 'german' => 'Auf Lager'],
            ['alias' => 'enum.car_status.reserved', 'service' => Service::Common, 'english' => 'Reserved', 'ukrainian' => 'Зарезервовано', 'spain' => 'Reservado', 'french' => 'Réservé', 'german' => 'Reserviert'],
            ['alias' => 'enum.car_status.sold', 'service' => Service::Common, 'english' => 'Sold', 'ukrainian' => 'Продано', 'spain' => 'Vendido', 'french' => 'Vendu', 'german' => 'Verkauft'],
            ['alias' => 'enum.car_status.withdrawn', 'service' => Service::Common, 'english' => 'Withdrawn', 'ukrainian' => 'Знято з продажу', 'spain' => 'Retirado', 'french' => 'Retiré', 'german' => 'Zurückgezogen'],

            // CarTrim
            ['alias' => 'enum.car_trim.base', 'service' => Service::Common, 'english' => 'Base', 'ukrainian' => 'Базова', 'spain' => 'Base', 'french' => 'De base', 'german' => 'Basis'],
            ['alias' => 'enum.car_trim.comfort', 'service' => Service::Common, 'english' => 'Comfort', 'ukrainian' => 'Комфорт', 'spain' => 'Confort', 'french' => 'Confort', 'german' => 'Komfort'],
            ['alias' => 'enum.car_trim.business', 'service' => Service::Common, 'english' => 'Business', 'ukrainian' => 'Бізнес', 'spain' => 'Ejecutivo', 'french' => 'Business', 'german' => 'Business'],
            ['alias' => 'enum.car_trim.premium', 'service' => Service::Common, 'english' => 'Premium', 'ukrainian' => 'Преміум', 'spain' => 'Premium', 'french' => 'Premium', 'german' => 'Premium'],
            ['alias' => 'enum.car_trim.sport', 'service' => Service::Common, 'english' => 'Sport', 'ukrainian' => 'Спорт', 'spain' => 'Deportivo', 'french' => 'Sport', 'german' => 'Sport'],

            // DriveType
            ['alias' => 'enum.drive_type.fwd', 'service' => Service::Common, 'english' => 'FWD', 'ukrainian' => 'Передній привід', 'spain' => 'Tracción delantera', 'french' => 'Traction avant', 'german' => 'Frontantrieb'],
            ['alias' => 'enum.drive_type.rwd', 'service' => Service::Common, 'english' => 'RWD', 'ukrainian' => 'Задній привід', 'spain' => 'Tracción trasera', 'french' => 'Propulsion', 'german' => 'Hinterradantrieb'],
            ['alias' => 'enum.drive_type.awd', 'service' => Service::Common, 'english' => 'AWD', 'ukrainian' => 'Повний привід (AWD)', 'spain' => 'Tracción total (AWD)', 'french' => 'Transmission intégrale (AWD)', 'german' => 'Allradantrieb (AWD)'],
            ['alias' => 'enum.drive_type.4wd', 'service' => Service::Common, 'english' => '4WD', 'ukrainian' => 'Повний привід (4WD)', 'spain' => 'Tracción 4x4', 'french' => 'Quatre roues motrices (4WD)', 'german' => 'Allradantrieb (4WD)'],

            // EmployeeStatus
            ['alias' => 'enum.employee_status.active', 'service' => Service::Common, 'english' => 'Active', 'ukrainian' => 'Активний', 'spain' => 'Activo', 'french' => 'Actif', 'german' => 'Aktiv'],
            ['alias' => 'enum.employee_status.inactive', 'service' => Service::Common, 'english' => 'Inactive', 'ukrainian' => 'Неактивний', 'spain' => 'Inactivo', 'french' => 'Inactif', 'german' => 'Inaktiv'],

            // FuelType
            ['alias' => 'enum.fuel_type.petrol', 'service' => Service::Common, 'english' => 'Petrol', 'ukrainian' => 'Бензин', 'spain' => 'Gasolina', 'french' => 'Essence', 'german' => 'Benzin'],
            ['alias' => 'enum.fuel_type.diesel', 'service' => Service::Common, 'english' => 'Diesel', 'ukrainian' => 'Дизель', 'spain' => 'Diésel', 'french' => 'Diesel', 'german' => 'Diesel'],
            ['alias' => 'enum.fuel_type.hybrid', 'service' => Service::Common, 'english' => 'Hybrid', 'ukrainian' => 'Гібрид', 'spain' => 'Híbrido', 'french' => 'Hybride', 'german' => 'Hybrid'],
            ['alias' => 'enum.fuel_type.plug_in_hybrid', 'service' => Service::Common, 'english' => 'Plug-in Hybrid', 'ukrainian' => 'Плагін-гібрид', 'spain' => 'Híbrido enchufable', 'french' => 'Hybride rechargeable', 'german' => 'Plug-in-Hybrid'],
            ['alias' => 'enum.fuel_type.electric', 'service' => Service::Common, 'english' => 'Electric', 'ukrainian' => 'Електро', 'spain' => 'Eléctrico', 'french' => 'Électrique', 'german' => 'Elektro'],
            ['alias' => 'enum.fuel_type.lpg', 'service' => Service::Common, 'english' => 'LPG', 'ukrainian' => 'Газ (LPG)', 'spain' => 'GLP', 'french' => 'GPL', 'german' => 'Autogas (LPG)'],

            // Transmission
            ['alias' => 'enum.transmission.manual', 'service' => Service::Common, 'english' => 'Manual', 'ukrainian' => 'Механічна', 'spain' => 'Manual', 'french' => 'Manuelle', 'german' => 'Schaltgetriebe'],
            ['alias' => 'enum.transmission.automatic', 'service' => Service::Common, 'english' => 'Automatic', 'ukrainian' => 'Автоматична', 'spain' => 'Automática', 'french' => 'Automatique', 'german' => 'Automatik'],
            ['alias' => 'enum.transmission.cvt', 'service' => Service::Common, 'english' => 'CVT', 'ukrainian' => 'Варіатор (CVT)', 'spain' => 'CVT', 'french' => 'CVT', 'german' => 'Stufenloses Getriebe (CVT)'],
            ['alias' => 'enum.transmission.dual_clutch', 'service' => Service::Common, 'english' => 'Dual Clutch', 'ukrainian' => 'Робот з подвійним зчепленням', 'spain' => 'Doble embrague', 'french' => 'Double embrayage', 'german' => 'Doppelkupplungsgetriebe'],
            ['alias' => 'enum.transmission.amt', 'service' => Service::Common, 'english' => 'AMT', 'ukrainian' => 'Роботизована (AMT)', 'spain' => 'AMT', 'french' => 'Robotisée (AMT)', 'german' => 'Automatisiertes Schaltgetriebe (AMT)'],
        ];

        foreach ($translates as $translate) {
            Translate::updateOrCreate(['alias' => $translate['alias']], $translate);
        }
    }
}
