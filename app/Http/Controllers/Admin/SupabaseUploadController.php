<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\SupabaseStorageService;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use RuntimeException;

class SupabaseUploadController extends Controller
{
    /**
     * Create a one-time URL for a browser upload to Supabase Storage.
     */
    public function store(Request $request, SupabaseStorageService $supabaseStorage): JsonResponse
    {
        $validated = $request->validate([
            'directory' => ['required', 'string', Rule::in(['achievements', 'webinars'])],
            'extension' => ['required', 'string', Rule::in(['jpg', 'jpeg', 'png', 'webp'])],
            'mime_type' => ['required', 'string', Rule::in(['image/jpeg', 'image/png', 'image/webp'])],
            'size' => ['required', 'integer', 'max:5242880'],
        ]);

        try {
            return response()->json(
                $supabaseStorage->createSignedUploadUrl($validated['directory'], $validated['extension']),
            );
        } catch (ConnectionException|RequestException|RuntimeException) {
            return response()->json([
                'message' => 'Tidak dapat menyiapkan unggahan ke Supabase Storage. Periksa konfigurasi dan koneksi lalu coba lagi.',
            ], 503);
        }
    }
}
