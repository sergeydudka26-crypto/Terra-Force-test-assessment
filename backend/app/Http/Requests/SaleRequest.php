<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SaleRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        if ($this->isMethod('GET')) {
            return [
                'filter' => 'sometimes|array',
                'filter.dealer_id' => 'sometimes|integer|exists:dealers,id',
                'filter.employee_id' => 'sometimes|integer|exists:employees,id',
                'filter.car_id' => 'sometimes|integer|exists:cars,id',
                'filter.from' => 'sometimes|date',
                'filter.to' => 'sometimes|date',
                'sort' => [
                    'sometimes',
                    'array:id,sold_at,list_price,sold_price',
                ],
                'limit' => 'sometimes|integer|min:1|max:100',
            ];
        }

        return [];
    }
}
