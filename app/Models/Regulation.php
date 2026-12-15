<?php

namespace App\Models;

use Database\Factories\RegulationFactory;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class Regulation extends Model
{
    private const CacheKey = 'portal.regulations';

    /** @use HasFactory<RegulationFactory> */
    use HasFactory;

    protected static function booted(): void
    {
        static::saved(fn () => Cache::forget(self::CacheKey));
        static::deleted(fn () => Cache::forget(self::CacheKey));
    }

    /** @return Collection<int, self> */
    public static function cachedOrdered(): Collection
    {
        return Cache::remember(self::CacheKey, 300,
            fn (): Collection => static::orderBy('sort_order')->orderBy('id')->get());
    }

    /** @var list<string> */
    protected $fillable = [
        'title', 'description', 'badge', 'file_meta', 'key_points_title',
        'key_points', 'file_url', 'download_label', 'is_regional', 'sort_order',
    ];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'key_points' => 'array',
            'is_regional' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * Automatically resolve the document info string (e.g. "PDF • 2.1 MB") from a local path or HTTPS URL.
     */
    public static function resolveFileMeta(string $fileUrl): ?string
    {
        $fileUrl = trim($fileUrl);

        if (preg_match('~\A/documents/[A-Za-z0-9_-][A-Za-z0-9_.-]*\.pdf\z~i', $fileUrl) === 1) {
            $fullPath = public_path(ltrim($fileUrl, '/'));

            if (is_file($fullPath)) {
                $bytes = @filesize($fullPath);

                if (is_int($bytes) && $bytes > 0) {
                    return self::formatDocumentSize($bytes);
                }
            }

            return null;
        }

        if (filter_var($fileUrl, FILTER_VALIDATE_URL) === false || parse_url($fileUrl, PHP_URL_SCHEME) !== 'https') {
            return null;
        }

        $host = strtolower((string) parse_url($fileUrl, PHP_URL_HOST));

        if (str_ends_with($host, '.test')) {
            return null;
        }

        try {
            $headResponse = Http::connectTimeout(3)
                ->timeout(5)
                ->head($fileUrl);

            if ($headResponse->successful()) {
                $contentLength = $headResponse->header('Content-Length');

                if (is_numeric($contentLength) && (int) $contentLength > 0) {
                    return self::formatDocumentSize((int) $contentLength);
                }
            }

            $rangeResponse = Http::connectTimeout(3)
                ->timeout(5)
                ->withHeaders(['Range' => 'bytes=0-0'])
                ->get($fileUrl);

            if ($rangeResponse->successful()) {
                $contentRange = $rangeResponse->header('Content-Range');

                if (preg_match('~/(\d+)\z~', $contentRange, $matches) === 1 && (int) $matches[1] > 0) {
                    return self::formatDocumentSize((int) $matches[1]);
                }

                $contentLength = $rangeResponse->header('Content-Length');

                if (is_numeric($contentLength) && (int) $contentLength > 1) {
                    return self::formatDocumentSize((int) $contentLength);
                }
            }
        } catch (\Throwable) {
            return null;
        }

        return null;
    }

    /**
     * Format byte count into "PDF • X.X MB" or "PDF • XXX KB".
     */
    public static function formatDocumentSize(int $bytes): string
    {
        if ($bytes >= 1024 * 1024) {
            return 'PDF • '.number_format($bytes / (1024 * 1024), 1, '.', '').' MB';
        }

        if ($bytes >= 1024) {
            return 'PDF • '.(int) round($bytes / 1024).' KB';
        }

        return 'PDF • '.$bytes.' B';
    }
}
