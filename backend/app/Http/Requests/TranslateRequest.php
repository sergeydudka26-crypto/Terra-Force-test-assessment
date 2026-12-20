<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\Service;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class TranslateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'alias' => ['required', 'string', 'max:255', 'unique:translates,alias,'.$this->route('translate')?->id],
            'service' => ['required', new Enum(Service::class)],
            'english' => ['required', 'string'],
            'ukrainian' => ['required', 'string'],
            'spain' => ['required', 'string'],
            'french' => ['required', 'string'],
            'german' => ['required', 'string'],
        ];
    }
}
