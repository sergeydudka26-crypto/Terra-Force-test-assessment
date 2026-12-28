<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ListUserRequest extends FormRequest
{
    /** @return array<string, ValidationRule|array<mixed>|string> */
    public function rules(): array
    {
        return [
            'filter' => ['sometimes', 'array:name,email'],
            'filter.*' => ['string', 'max:255'],
            'sort' => ['sometimes', 'array:id,name,email,created_at'],
            'sort.*' => ['in:asc,desc'],
        ];
    }
}
