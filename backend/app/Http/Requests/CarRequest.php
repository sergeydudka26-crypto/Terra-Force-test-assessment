<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CarRequest extends FormRequest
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
                'filter' => ['sometimes', 'array:id,model,manufacturer,dealer,size,color,fuel'],
                'filter.*' => ['string', 'max:255'],
                'sort' => ['sometimes', 'array:id,model,manufacturer,dealer,size,color,fuel'],
                'sort.*' => ['in:asc,desc'],
                'page' => ['sometimes', 'integer', 'min:1'],
                'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
            ];
        }

        return [
            'manufacturer_id' => [
                'required',
                'integer',
                'exists:manufacturers,id',
                Rule::exists('dealer_manufacturer', 'manufacturer_id')
                    ->where('dealer_id', $this->integer('dealer_id')),
            ],
            'dealer_id' => ['required', 'integer', 'exists:dealers,id'],
            'model' => ['required', 'string', 'min:2', 'max:255'],
            'size' => ['required', 'string', 'min:2', 'max:100'],
            'color' => ['required', 'string', 'min:2', 'max:100'],
            'fuel' => ['required', 'string', 'min:2', 'max:100'],
        ];
    }
}
