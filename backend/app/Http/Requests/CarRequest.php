<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\BodyType;
use App\Enums\CarCondition;
use App\Enums\CarStatus;
use App\Enums\CarTrim;
use App\Enums\DriveType;
use App\Enums\FuelType;
use App\Enums\Transmission;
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
                'filter' => ['sometimes', 'array:id,model,manufacturer,dealer,color,vin,year,price,status'],
                'filter.*' => ['string', 'max:255'],
                'sort' => ['sometimes', 'array:id,model,manufacturer,dealer,color,vin,year,price,status'],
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
            'dealer_id' => ['required', 'integer', Rule::exists('dealers', 'id')->whereNull('deleted_at')],
            'model' => ['required', 'string', 'min:2', 'max:255'],
            'color' => ['required', 'string', 'min:2', 'max:100'],
            'vin' => ['required', 'string', 'min:17', 'max:17', Rule::unique('cars', 'vin')->ignore($this->route('car'))],
            'engine_volume' => ['required', 'decimal:0,2'],
            'status' => ['required', Rule::enum(CarStatus::class)],
            'transmission' => ['required', Rule::enum(Transmission::class)],
            'drive_type' => ['required', Rule::enum(DriveType::class)],
            'fuel_type' => ['required', Rule::enum(FuelType::class)],
            'body_type' => ['required', Rule::enum(BodyType::class)],
            'trim_level' => ['required', Rule::enum(CarTrim::class)],
            'condition' => ['required', Rule::enum(CarCondition::class)],
            'year' => ['required', 'integer'],
            'price' => ['required', 'decimal:0,2'],
        ];
    }
}
