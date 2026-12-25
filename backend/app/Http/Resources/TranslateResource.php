<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TranslateResource extends JsonResource
{
    public static $wrap = null;

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'alias' => $this->resource->alias,
            'service' => $this->resource->service->value,
            'english' => $this->resource->english,
            'ukrainian' => $this->resource->ukrainian,
            'spain' => $this->resource->spain,
            'french' => $this->resource->french,
            'german' => $this->resource->german,
        ];
    }
}
