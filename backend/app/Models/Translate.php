<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\Service;
use Illuminate\Database\Eloquent\Model;

class Translate extends Model
{
    /** @property int $id */
    /** @property string $alias */
    /** @property Service $service */
    /** @property string $english */
    /** @property string $ukrainian */
    /** @property string $spain */
    /** @property string $french */
    /** @property string $german */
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
