<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\BodyType;
use App\Enums\CarCondition;
use App\Enums\CarStatus;
use App\Enums\CarTrim;
use App\Enums\DriveType;
use App\Enums\FuelType;
use App\Enums\Transmission;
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

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'status' => CarStatus::class,
            'transmission' => Transmission::class,
            'drive_type' => DriveType::class,
            'fuel_type' => FuelType::class,
            'body_type' => BodyType::class,
            'trim_level' => CarTrim::class,
            'condition' => CarCondition::class,
            'price' => 'decimal:2',
        ];
    }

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
