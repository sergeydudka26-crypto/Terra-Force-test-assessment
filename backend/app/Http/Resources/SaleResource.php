<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SaleResource extends JsonResource
{
    public static $wrap = null;

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'car' => new CarResource($this->whenLoaded('car')),
            'dealer' => new DealerResource($this->whenLoaded('dealer')),
            'employee' => new EmployeeResource($this->whenLoaded('employee')),
            'list_price' => $this->resource->list_price,
            'sold_price' => $this->resource->sold_price,
            'sold_at' => $this->resource->sold_at,
        ];
    }
}
