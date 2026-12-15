<?php

namespace App\Http\Requests;

use App\Models\Setting;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SavePersandianServicesRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'content' => ['required', 'array:badge,title,description,cards'],
            'content.badge' => ['required', 'string', 'max:100'],
            'content.title' => ['required', 'string', 'max:255'],
            'content.description' => ['required', 'string', 'max:2000'],
            'content.cards' => ['present', 'array', 'list', 'max:12'],
            'content.cards.*' => ['required', 'array:id,category,subtitle,iconName,accentColor,items,footerRef'],
            'content.cards.*.id' => ['required', 'string', 'max:100', 'regex:/\A[a-zA-Z0-9_-]+\z/', 'distinct'],
            'content.cards.*.category' => ['required', 'string', 'max:255'],
            'content.cards.*.subtitle' => ['nullable', 'string', 'max:500'],
            'content.cards.*.iconName' => ['required', Rule::in(Setting::PersandianServiceIcons)],
            'content.cards.*.accentColor' => ['required', Rule::in(Setting::PersandianServiceColors)],
            'content.cards.*.footerRef' => ['nullable', 'string', 'max:500'],
            'content.cards.*.items' => ['required', 'array', 'list', 'min:1', 'max:30'],
            'content.cards.*.items.*' => ['required', 'array:title,description'],
            'content.cards.*.items.*.title' => ['nullable', 'string', 'max:255'],
            'content.cards.*.items.*.description' => ['required', 'string', 'max:2000'],
        ];
    }
}
