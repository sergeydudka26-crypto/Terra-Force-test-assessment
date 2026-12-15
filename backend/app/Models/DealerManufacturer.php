<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

class DealerManufacturer extends Pivot
{
    protected $table = 'dealer_manufacturer';

    public $incrementing = true;
}
