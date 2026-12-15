<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SaveAchievementRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /** @return array<string, list<string>> */
    public function rules(): array
    {
        return [
            'image_url' => ['required', 'string', 'url:https', 'max:8192'],
            'image_urls' => ['sometimes', 'nullable', 'array', 'list', 'max:20'],
            'image_urls.*' => ['required', 'string', 'url:https', 'max:8192', 'distinct'],
            'description' => ['required', 'string', 'max:10000'],
            'posted_at' => ['required', 'date_format:Y-m-d'],
            'photo_file' => ['prohibited'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'image_url.required' => 'URL gambar wajib diisi.',
            'image_url.url' => 'Masukkan URL gambar HTTPS yang valid.',
            'image_url.max' => 'URL gambar maksimal 8192 karakter.',
            'description.required' => 'Deskripsi wajib diisi.',
            'description.max' => 'Deskripsi maksimal 10000 karakter.',
            'posted_at.required' => 'Tanggal postingan wajib diisi.',
            'posted_at.date_format' => 'Tanggal postingan harus berupa tanggal yang valid (YYYY-MM-DD).',
            'photo_file.prohibited' => 'Gunakan URL gambar Instagram untuk postingan ini.',
        ];
    }
}
