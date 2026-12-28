<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ManufacturerResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'name' => $this->resource->name,
            'country' => $this->resource->country,
            'dealers' => DealerResource::collection($this->whenLoaded('dealers')),
            'cars_count' => $this->resource->cars_count ?? 0,
            'dealers_count' => $this->resource->dealers_count ?? 0,
        ];
    }
}
