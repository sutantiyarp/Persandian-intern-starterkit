<?php

namespace App\Http\Requests;

use App\Models\Regulation;
use Closure;
use Illuminate\Foundation\Http\FormRequest;

class SaveRegulationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /** @return array<string, array<int, string|Closure>> */
    public function rules(): array
    {
        $maxSortOrder = Regulation::count() + 1;

        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:10000'],
            'badge' => ['required', 'string', 'max:255'],
            'file_meta' => ['nullable', 'string', 'max:255'],
            'key_points_title' => ['nullable', 'string', 'max:255'],
            'key_points' => ['present', 'array', 'list', 'max:20'],
            'key_points.*' => ['required', 'string', 'max:2000'],
            'file_url' => [
                'bail', 'required', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail): void {
                    $isLocalDocument = preg_match('~\A/documents/[A-Za-z0-9_-][A-Za-z0-9_.-]*\.pdf\z~i', $value) === 1;
                    $isHttpsUrl = filter_var($value, FILTER_VALIDATE_URL) !== false
                        && parse_url($value, PHP_URL_SCHEME) === 'https';

                    if (! $isLocalDocument && ! $isHttpsUrl) {
                        $fail('Gunakan URL HTTPS atau path PDF /documents/nama-file.pdf.');
                    }
                },
            ],
            'download_label' => ['required', 'string', 'max:255'],
            'is_regional' => ['required', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:'.$maxSortOrder],
        ];
    }

    /** @return array<string, string> */
    public function attributes(): array
    {
        return [
            'title' => 'judul regulasi',
            'description' => 'deskripsi',
            'badge' => 'kategori',
            'file_meta' => 'informasi dokumen',
            'key_points_title' => 'judul poin penting',
            'key_points' => 'poin penting',
            'key_points.*' => 'poin penting',
            'file_url' => 'tautan dokumen',
            'download_label' => 'label tombol unduh',
            'is_regional' => 'regulasi daerah',
            'sort_order' => 'urutan tampil',
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'required' => ':attribute wajib diisi.',
            'string' => ':attribute harus berupa teks.',
            'sort_order.integer' => 'Urutan tampil harus berupa bilangan bulat.',
            'sort_order.min' => 'Urutan tampil minimal 0.',
            'sort_order.max' => 'Urutan tampil maksimal :max.',
            'key_points.max' => 'Poin penting maksimal 20 butir.',
            'key_points.*.max' => 'Setiap poin penting maksimal 2000 karakter.',
        ];
    }
}
