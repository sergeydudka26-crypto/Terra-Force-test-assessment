<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'first_name' => $this->resource->first_name,
            'last_name' => $this->resource->last_name,
            'email' => $this->resource->email,
            'phone' => $this->resource->phone,
            'dealer' => new DealerResource($this->whenLoaded('dealer')),
            'status' => $this->resource->status,
            'salary' => $this->resource->salary,
            'dealer_id' => $this->resource->dealer_id,
            'position' => $this->resource->position,
            'hire_date' => $this->resource->hire_date,
            'fired_date' => $this->resource->fired_date,
            'department' => $this->resource->department,
            'address' => $this->resource->address,
        ];
    }
}
