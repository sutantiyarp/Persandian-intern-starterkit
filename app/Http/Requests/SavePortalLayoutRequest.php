<?php

namespace App\Http\Requests;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class SavePortalLayoutRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        if (is_string($this->input('content'))) {
            $content = json_decode($this->input('content'), true);

            if (is_array($content)) {
                $this->merge(['content' => $content]);
            }
        }
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'logo_file.image' => 'Gunakan file logo berformat JPG atau PNG.',
            'logo_file.mimes' => 'Gunakan file logo berformat JPG atau PNG.',
            'logo_file.extensions' => 'Gunakan file logo berformat JPG atau PNG.',
            'logo_file.max' => 'Ukuran logo maksimal 5 MB.',
        ];
    }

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
        $rules = [
            'logo_file' => ['bail', 'nullable', 'image', 'mimes:jpg,jpeg,png', 'extensions:jpg,jpeg,png', 'max:5120'],
            'content' => ['required', 'array:brand,badge,guide_label,use_logo,logo_url,header_links,description,copyright,quick_title,quick_links,references_title,reference_links,contact_title,email_label,email,phone_label,phone,address'],
            'content.use_logo' => ['required', 'boolean'],
            'content.logo_url' => ['nullable', 'url:https', 'max:2048'],
            'content.description' => ['required', 'string', 'max:2000'],
            'content.copyright' => ['required', 'string', 'max:255'],
            'content.email' => ['required', 'email', 'max:255'],
            'content.phone' => ['required', 'string', 'max:60'],
            'content.address' => ['required', 'string', 'max:500'],
        ];
        foreach (['brand', 'badge', 'guide_label', 'quick_title', 'references_title', 'contact_title', 'email_label', 'phone_label'] as $field) {
            $rules['content.'.$field] = ['required', 'string', 'max:100'];
        }
        foreach (['header_links', 'quick_links', 'reference_links'] as $field) {
            $rules['content.'.$field] = ['present', 'array', 'list', 'max:12'];
            $rules['content.'.$field.'.*'] = ['required', 'array:label,url'];
            $rules['content.'.$field.'.*.label'] = ['required', 'string', 'max:100'];
            $rules['content.'.$field.'.*.url'] = [
                'bail', 'required', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail): void {
                    $isAnchor = preg_match('/\A#[A-Za-z0-9_-]*\z/', $value) === 1;
                    $isHttps = filter_var($value, FILTER_VALIDATE_URL) !== false && parse_url($value, PHP_URL_SCHEME) === 'https';
                    if (! $isAnchor && ! $isHttps) {
                        $fail('Gunakan URL HTTPS atau tautan bagian halaman seperti #profil.');
                    }
                },
            ];
        }

        return $rules;
    }
}
