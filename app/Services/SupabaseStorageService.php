<?php

namespace App\Services;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;
use Throwable;

class SupabaseStorageService
{
    /**
     * Create a temporary URL that allows a browser to upload a public image
     * without exposing the Supabase service-role key.
     *
     * @return array{signed_url: string, public_url: string}
     */
    public function createSignedUploadUrl(string $directory, string $extension): array
    {
        $url = rtrim((string) config('services.supabase.url'), '/');
        $serviceRoleKey = config('services.supabase.service_role_key');
        $bucket = config('services.supabase.storage_bucket');

        if ($url === '' || ! is_string($serviceRoleKey) || $serviceRoleKey === '' || ! is_string($bucket) || $bucket === '') {
            throw new RuntimeException('Konfigurasi Supabase Storage belum lengkap.');
        }

        $path = trim($directory, '/').'/'.Str::uuid().'.'.Str::lower($extension);
        $signedPath = Http::withToken($serviceRoleKey)
            ->withHeaders([
                'apikey' => $serviceRoleKey,
                'x-upsert' => 'false',
            ])
            ->connectTimeout(5)
            ->timeout(15)
            ->post("{$url}/storage/v1/object/upload/sign/{$bucket}/{$path}")
            ->throw()
            ->json('url');

        if (! is_string($signedPath) || $signedPath === '') {
            throw new RuntimeException('Supabase Storage tidak mengembalikan URL unggahan.');
        }

        $signedUrl = Str::startsWith($signedPath, ['http://', 'https://'])
            ? $signedPath
            : "{$url}/storage/v1{$signedPath}";

        return [
            'signed_url' => $signedUrl,
            'public_url' => "{$url}/storage/v1/object/public/{$bucket}/{$path}",
        ];
    }

    /**
     * Upload a public image to the configured Supabase Storage bucket.
     */
    public function uploadImage(UploadedFile $file, string $directory): string
    {
        $url = rtrim((string) config('services.supabase.url'), '/');
        $serviceRoleKey = config('services.supabase.service_role_key');
        $bucket = config('services.supabase.storage_bucket');

        if ($url === '' || ! is_string($serviceRoleKey) || $serviceRoleKey === '' || ! is_string($bucket) || $bucket === '') {
            throw new RuntimeException('Konfigurasi Supabase Storage belum lengkap.');
        }

        $extension = $file->extension() ?: 'bin';
        $path = trim($directory, '/').'/'.Str::uuid().'.'.$extension;
        $contents = file_get_contents($file->getRealPath());

        if ($contents === false) {
            throw new RuntimeException('File gambar tidak dapat dibaca.');
        }

        Http::withToken($serviceRoleKey)
            ->withHeaders([
                'apikey' => $serviceRoleKey,
                'x-upsert' => 'true',
            ])
            ->connectTimeout(20)
            ->timeout(90)
            ->retry(2, 500, fn (Throwable $exception): bool => $exception instanceof ConnectionException)
            ->withBody($contents, $file->getMimeType() ?? 'application/octet-stream')
            ->post("{$url}/storage/v1/object/{$bucket}/{$path}")
            ->throw();

        return "{$url}/storage/v1/object/public/{$bucket}/{$path}";
    }
}
