<?php

declare(strict_types=1);

namespace App\Enums;

enum CarTrim: string
{
    case Base = 'base';
    case Comfort = 'comfort';
    case Business = 'business';
    case Premium = 'premium';
    case Sport = 'sport';
}
