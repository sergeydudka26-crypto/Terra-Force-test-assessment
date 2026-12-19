<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\Service;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Translate extends Model
{
    use HasFactory;

    protected $fillable = [
        'alias',
        'service',
        'english',
        'ukrainian',
        'spain',
        'french',
        'german',
    ];

    protected $casts = [
        'service' => Service::class,
    ];
}
