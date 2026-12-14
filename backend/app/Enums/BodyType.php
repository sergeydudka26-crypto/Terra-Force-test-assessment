<?php

declare(strict_types=1);

namespace App\Enums;

enum BodyType: string
{
    case Sedan = 'sedan';
    case Hatchback = 'hatchback';
    case Liftback = 'liftback';
    case Wagon = 'wagon';
    case Coupe = 'coupe';
    case Convertible = 'convertible';
    case Suv = 'suv';
    case Crossover = 'crossover';
    case Minivan = 'minivan';
    case Pickup = 'pickup';
    case Van = 'van';
}
