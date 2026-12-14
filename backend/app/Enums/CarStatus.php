<?php

declare(strict_types=1);

namespace App\Enums;

enum CarStatus: string
{
    case InTransit = 'in_transit';
    case InStock = 'in_stock';
    case Reserved = 'reserved';
    case Sold = 'sold';
    case Withdrawn = 'withdrawn';
}
