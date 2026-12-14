<?php

declare(strict_types=1);

namespace App\Enums;

enum DriveType: string
{
    case Fwd = 'fwd';
    case Rwd = 'rwd';
    case Awd = 'awd';
    case FourWd = '4wd';
}
