<?php

namespace App\Http\Requests;

use App\Models\Setting;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveInternshipGuideRequest extends FormRequest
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
            'schedule' => ['sometimes', 'required', 'array:eyebrow,title,schedule_title,icon,today_label,days'],
            'schedule.eyebrow' => ['required_with:schedule', 'string', 'max:100'],
            'schedule.title' => ['required_with:schedule', 'string', 'max:255'],
            'schedule.schedule_title' => ['required_with:schedule', 'string', 'max:255'],
            'schedule.icon' => ['required_with:schedule', Rule::in(array_keys(Setting::InternshipGuideIcons))],
            'schedule.today_label' => ['required_with:schedule', 'string', 'max:30'],
            'schedule.days' => ['required_with:schedule', 'array', 'list', 'min:1', 'max:7'],
            'schedule.days.*' => ['array:day,dayIndex,time,isWfh'],
            'schedule.days.*.day' => ['required', 'string', 'max:40'],
            'schedule.days.*.dayIndex' => ['required', 'integer', 'between:0,6', 'distinct'],
            'schedule.days.*.time' => ['required', 'string', 'max:100'],
            'schedule.days.*.isWfh' => ['required', 'boolean'],
            'sections' => ['present', 'array', 'list', 'max:12'],
            'sections.*' => ['required', 'array:id,title,icon,layout,items'],
            'sections.*.id' => ['required', 'string', 'max:100', 'distinct', 'regex:/\A(?:rules|documents|section-[a-zA-Z0-9_-]+)\z/'],
            'sections.*.layout' => ['sometimes', 'required', Rule::in(['text', 'boxes'])],
            'sections.*.title' => ['required', 'string', 'max:255'],
            'sections.*.icon' => ['required', Rule::in(array_keys(Setting::InternshipGuideIcons))],
            'sections.*.items' => ['required', 'array', 'list', 'min:1', 'max:30'],
            'sections.*.items.*' => ['required', 'array:title,text,link_label,link_url'],
            'sections.*.items.*.title' => ['nullable', 'string', 'max:255'],
            'sections.*.items.*.text' => ['required', 'string', 'max:2000'],
            'sections.*.items.*.link_label' => ['nullable', 'string', 'max:100', 'required_with:sections.*.items.*.link_url'],
            'sections.*.items.*.link_url' => [
                'bail', 'nullable', 'string', 'max:2048', 'required_with:sections.*.items.*.link_label',
                function (string $attribute, mixed $value, Closure $fail): void {
                    $isDocument = preg_match('~\A/documents/[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:pdf|docx?|xlsx?|pptx?)\z~i', $value) === 1;
                    $isHttps = filter_var($value, FILTER_VALIDATE_URL) !== false && parse_url($value, PHP_URL_SCHEME) === 'https';

                    if (! $isDocument && ! $isHttps) {
                        $fail('Gunakan URL HTTPS atau path dokumen /documents/nama-file.docx.');
                    }
                },
            ],
        ];
    }
}
