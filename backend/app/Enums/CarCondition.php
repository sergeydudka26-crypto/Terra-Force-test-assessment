<?php

declare(strict_types=1);

namespace App\Enums;

enum CarCondition: string
{
    case New = 'new';
    case Used = 'used';
    case Refurbished = 'refurbished';
}
