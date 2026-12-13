<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Employee extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'status',
        'salary',
        'manufacturer_id',
        'dealer_id',
        'hire_date',
        'fired_date',
        'department',
        'address',
    ];

    /**
     * Get the manufacturer that owns the employee.
     */
    public function manufacturer(): BelongsTo
    {
        return $this->belongsTo(Manufacturer::class);
    }

    /**
     * Get the user associated with the employee (if they are a head of department).
     */
    public function headOfDepartment(): HasOne
    {
        return $this->hasOne(User::class);
    }

    /**
     * Get the dealer that owns the employee.
     */
    public function dealer(): BelongsTo
    {
        return $this->belongsTo(Dealer::class);
    }
}
