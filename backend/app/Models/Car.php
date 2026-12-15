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
 * @property int|null $engine_volume
 * @property string $status
 * @property string $transmission
 * @property string $drive_type
 * @property string $fuel_type
 * @property string $body_type
 * @property string $trim_level
 * @property string $condition
 * @property int $year
 * @property int $price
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
        'engine_volume',
        'status',
        'transmission',
        'drive_type',
        'fuel_type',
        'body_type',
        'trim_level',
        'condition',
        'year',
        'price',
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
