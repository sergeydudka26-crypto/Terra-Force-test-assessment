<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\SaleFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $car_id
 * @property int $dealer_id
 * @property int $employee_id
 * @property float $list_price
 * @property float $sold_price
 * @property Carbon $sold_at
 */
final class Sale extends Model
{
    /** @use HasFactory<SaleFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'car_id',
        'dealer_id',
        'employee_id',
        'list_price',
        'sold_price',
        'sold_at',
    ];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'list_price' => 'decimal:2',
            'sold_price' => 'decimal:2',
            'sold_at' => 'datetime',
        ];
    }

    /** @return BelongsTo<Car, Sale> */
    public function car(): BelongsTo
    {
        /** @var BelongsTo<Car, Sale> */
        return $this->belongsTo(Car::class);
    }

    /** @return BelongsTo<Dealer, Sale> */
    public function dealer(): BelongsTo
    {
        /** @var BelongsTo<Dealer, Sale> */
        return $this->belongsTo(Dealer::class);
    }

    /** @return BelongsTo<Employee, Sale> */
    public function employee(): BelongsTo
    {
        /** @var BelongsTo<Employee, Sale> */
        return $this->belongsTo(Employee::class);
    }
}
