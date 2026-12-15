<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\EmployeeStatus;
use Database\Factories\EmployeeFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $first_name
 * @property string $last_name
 * @property string $email
 * @property string|null $phone
 * @property EmployeeStatus $status
 * @property float $salary
 * @property int $dealer_id
 * @property string|null $position
 * @property Carbon $hire_date
 * @property Carbon|null $fired_date
 * @property string $department
 * @property string|null $address
 */
class Employee extends Model
{
    /** @use HasFactory<EmployeeFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'status',
        'salary',
        'dealer_id',
        'position',
        'hire_date',
        'fired_date',
        'department',
        'address',
    ];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'status' => EmployeeStatus::class,
            'salary' => 'decimal:2',
            'hire_date' => 'date',
            'fired_date' => 'date',
        ];
    }

    /**
     * Get the user associated with the employee (if they are a head of department).
     *
     * @return HasOne<User, Employee>
     */
    public function headOfDepartment(): HasOne
    {
        /** @var HasOne<User, Employee> */
        return $this->hasOne(User::class);
    }

    /**
     * Get the dealer that owns the employee.
     *
     * @return BelongsTo<Dealer, Employee>
     */
    public function dealer(): BelongsTo
    {
        /** @var BelongsTo<Dealer, Employee> */
        return $this->belongsTo(Dealer::class);
    }
}
