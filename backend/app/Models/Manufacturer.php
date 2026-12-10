<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Manufacturer extends Model
{
    protected $fillable = ['name', 'country', 'dealer_id'];

    public function cars(): HasMany
    {
        return $this->hasMany(Car::class);
    }

    public function dealers(): BelongsToMany
    {
        return $this->belongsToMany(Dealer::class);
    }
}
