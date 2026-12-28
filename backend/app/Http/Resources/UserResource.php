<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'name' => $this->resource->name,
            'email' => $this->resource->email,
            'employee_id' => $this->resource->employee_id,
            'employee' => $this->whenLoaded('employee', fn () => $this->employeeSummary()),
            'created_at' => $this->resource->created_at,
            'updated_at' => $this->resource->updated_at,
        ];
    }

    /**
     * @return array{full_name: string}|null
     */
    private function employeeSummary(): ?array
    {
        $employee = $this->resource->employee;

        if ($employee === null) {
            return null;
        }

        return [
            'full_name' => trim($employee->first_name.' '.$employee->last_name),
        ];
    }
}
