<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CarResource extends JsonResource
{
    public static $wrap = null;

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'manufacturer' => new ManufacturerResource($this->whenLoaded('manufacturer')),
            'dealer' => new DealerResource($this->whenLoaded('dealer')),
            'model' => $this->resource->model,
            'color' => $this->resource->color,
            'vin' => $this->resource->vin,
            'engine_volume' => $this->resource->engine_volume,
            'status' => $this->resource->status,
            'transmission' => $this->resource->transmission,
            'drive_type' => $this->resource->drive_type,
            'fuel_type' => $this->resource->fuel_type,
            'body_type' => $this->resource->body_type,
            'trim_level' => $this->resource->trim_level,
            'condition' => $this->resource->condition,
            'year' => $this->resource->year,
            'price' => $this->resource->price,
        ];
    }
}
