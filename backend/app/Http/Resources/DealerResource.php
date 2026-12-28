<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DealerResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'name' => $this->resource->name,
            'city' => $this->resource->city,
            'country' => $this->resource->country,
            'manufacturers' => ManufacturerResource::collection($this->whenLoaded('manufacturers')),
            'cars_count' => $this->resource->cars_count ?? 0,
            'employees_count' => $this->resource->employees_count ?? 0,
        ];
    }
}
