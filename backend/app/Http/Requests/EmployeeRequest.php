<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\EmployeeStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class EmployeeRequest extends FormRequest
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
                'filter' => ['sometimes', 'array:id,first_name,last_name,email,status,department,dealer_id,position'],
                'filter.*' => ['string', 'max:255'],
                'filter.id' => ['sometimes', 'integer', 'min:1'],
                'filter.dealer_id' => ['sometimes', 'integer', 'min:1'],
                'sort' => ['sometimes', 'array:id,first_name,last_name,email,status,department,dealer_id,position'],
                'sort.*' => ['in:asc,desc'],
                'page' => ['sometimes', 'integer', 'min:1'],
                'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
            ];
        }

        $rules = [
            'first_name' => ['required', 'string', 'min:2', 'max:255'],
            'last_name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('employees', 'email')->ignore($this->route('employee')),
            ],
            'phone' => ['nullable', 'string', 'max:20'],
            'status' => ['required', 'string', Rule::enum(EmployeeStatus::class)],
            'salary' => ['required', 'numeric', 'min:0'],
            'dealer_id' => ['required', 'integer', Rule::exists('dealers', 'id')->whereNull('deleted_at')],
            'position' => ['required', 'string', 'max:255'],
            'hire_date' => ['required', 'date'],
            'fired_date' => ['nullable', 'date', 'after:hire_date'],
            'department' => ['required', 'string', 'max:255'],
            'address' => ['nullable', 'string', 'max:255'],
        ];

        return $rules;
    }
}
