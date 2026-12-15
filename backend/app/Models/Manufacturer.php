<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\ManufacturerFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * @property int $id
 * @property string $name
 * @property string $country
 */
class Manufacturer extends Model
{
    /** @use HasFactory<ManufacturerFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = ['name', 'country'];

    /** @return HasMany<Car, Manufacturer> */
    public function cars(): HasMany
    {
        /** @var HasMany<Car, Manufacturer> */
        return $this->hasMany(Car::class);
    }

    /** @return HasMany<Employee, Manufacturer> */
    public function employees(): HasMany
    {
        /** @var HasMany<Employee, Manufacturer> */
        return $this->hasMany(Employee::class);
    }

    /** @return BelongsToMany<Dealer, Manufacturer> */
    public function dealers(): BelongsToMany
    {
        /** @var BelongsToMany<Dealer, Manufacturer> */
        return $this->belongsToMany(Dealer::class)->using(DealerManufacturer::class);
    }
}
