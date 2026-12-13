<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class DealerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        if ($this->isMethod('GET')) {
            return [
                'filter' => ['sometimes', 'array:id,name,city,country,employees_count,cars_count'],
                'filter.*' => ['string', 'max:255'],
                'filter.id' => ['sometimes', 'integer', 'min:1'],
                'filter.cars_count' => ['sometimes', 'integer', 'min:0'],
                'filter.employees_count' => ['sometimes', 'integer', 'min:0'],
                'sort' => ['sometimes', 'array:id,name,city,country,employees_count,cars_count'],
                'sort.*' => ['in:asc,desc'],
                'page' => ['sometimes', 'integer', 'min:1'],
                'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
            ];
        }

        return [
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'city' => ['required', 'string', 'min:2', 'max:255'],
            'country' => ['required', 'string', 'min:2', 'max:255'],
            'manufacturer_id' => [$this->isMethod('POST') ? 'required' : 'sometimes', 'array'],
            'manufacturer_id.*' => ['integer', 'distinct', 'exists:manufacturers,id'],
        ];
    }
}
