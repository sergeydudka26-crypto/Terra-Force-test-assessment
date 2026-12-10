<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Dealer extends Model
{
    protected $fillable = ['name', 'city', 'country', 'employees_count', 'manufacturer_id'];

    public function cars(): HasMany
    {
        return $this->hasMany(Car::class);
    }

    public function manufacturers(): BelongsToMany
    {
        return $this->belongsToMany(Manufacturer::class);
    }
}
