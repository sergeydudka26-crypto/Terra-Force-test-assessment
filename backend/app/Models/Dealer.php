<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\DealerFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * @property int $id
 * @property string $name
 * @property string $city
 * @property string $country
 */
class Dealer extends Model
{
    /** @use HasFactory<DealerFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = ['name', 'city', 'country'];

    /** @return HasMany<Car, Dealer> */
    public function cars(): HasMany
    {
        /** @var HasMany<Car, Dealer> */
        return $this->hasMany(Car::class);
    }

    /** @return HasMany<Employee, Dealer> */
    public function employees(): HasMany
    {
        /** @var HasMany<Employee, Dealer> */
        return $this->hasMany(Employee::class);
    }

    /** @return BelongsToMany<Manufacturer, Dealer> */
    public function manufacturers(): BelongsToMany
    {
        /** @var BelongsToMany<Manufacturer, Dealer> */
        return $this->belongsToMany(Manufacturer::class)->using(DealerManufacturer::class);
    }
}
