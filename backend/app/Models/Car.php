<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\CarFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * @property int $id
 * @property int $manufacturer_id
 * @property int $dealer_id
 * @property string $model
 * @property string $color
 * @property string $vin
 */
class Car extends Model
{
    /** @use HasFactory<CarFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'manufacturer_id',
        'dealer_id',
        'model',
        'color',
        'vin',
    ];

    /** @return BelongsTo<Manufacturer, Car> */
    public function manufacturer(): BelongsTo
    {
        /** @var BelongsTo<Manufacturer, Car> */
        return $this->belongsTo(Manufacturer::class);
    }

    /** @return BelongsTo<Dealer, Car> */
    public function dealer(): BelongsTo
    {
        /** @var BelongsTo<Dealer, Car> */
        return $this->belongsTo(Dealer::class);
    }
}
