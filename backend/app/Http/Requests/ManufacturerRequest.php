<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ManufacturerRequest extends FormRequest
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
                'filter' => ['sometimes', 'array:id,name,country,cars_count,dealers_count'],
                'filter.*' => ['string', 'max:255'],
                'filter.id' => ['sometimes', 'integer', 'min:1'],
                'filter.cars_count' => ['sometimes', 'integer', 'min:0'],
                'filter.dealers_count' => ['sometimes', 'integer', 'min:0'],
                'sort' => ['sometimes', 'array:id,name,country,cars_count,dealers_count'],
                'sort.*' => ['in:asc,desc'],
                'page' => ['sometimes', 'integer', 'min:1'],
                'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
            ];
        }

        return [
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'country' => ['required', 'string', 'min:2', 'max:255'],
            'dealer_id' => [$this->isMethod('POST') ? 'required' : 'sometimes', 'array'],
            'dealer_id.*' => ['integer', 'distinct', 'exists:dealers,id'],
        ];
    }
}
