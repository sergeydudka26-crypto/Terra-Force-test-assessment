<?php

declare(strict_types=1);

namespace App\Enums;

enum Service: string
{
    case Front = 'front';
    case Back = 'back';
    case Common = 'common';
}
