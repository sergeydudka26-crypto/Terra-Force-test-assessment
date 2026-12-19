<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TranslateResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'alias' => $this->alias,
            'service' => $this->service->value,
            'english' => $this->english,
            'ukrainian' => $this->ukrainian,
            'spain' => $this->spain,
            'french' => $this->french,
            'german' => $this->german,
        ];
    }
}
