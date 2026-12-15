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
                'filter' => ['sometimes', 'array:id,model,manufacturer,dealer,color,vin'],
                'filter.*' => ['string', 'max:255'],
                'sort' => ['sometimes', 'array:id,model,manufacturer,dealer,color,vin'],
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
            'color' => ['required', 'string', 'min:2', 'max:100'],
            'vin' => ['required', 'string', 'min:17', 'max:17', Rule::unique('cars', 'vin')->ignore($this->route('car'))],
            'engine_volume' => ['required', 'integer'],
            'status' => ['required', 'string'],
            'transmission' => ['required', 'string'],
            'drive_type' => ['required', 'string'],
            'fuel_type' => ['required', 'string'],
            'body_type' => ['required', 'string'],
            'trim_level' => ['required', 'string'],
            'condition' => ['required', 'string'],
            'year' => ['required', 'integer'],
            'price' => ['required', 'integer'],
        ];
    }
}
