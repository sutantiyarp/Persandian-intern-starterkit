<?php

namespace App\Models;

use Database\Factories\AchievementFactory;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Achievement extends Model
{
    private const CacheKey = 'portal.achievements';

    /** @use HasFactory<AchievementFactory> */
    use HasFactory;

    /** @var list<string> */
    protected $fillable = [
        'image_url',
        'image_urls',
        'description',
        'posted_at',
    ];

    protected static function booted(): void
    {
        static::saved(fn () => Cache::forget(self::CacheKey));
        static::deleted(fn () => Cache::forget(self::CacheKey));
    }

    /**
     * @return Collection<int, self>
     */
    public static function cachedOrdered(): Collection
    {
        return Cache::remember(self::CacheKey, 300,
            fn (): Collection => static::latest('posted_at')->latest('id')->get(['id', 'image_url', 'image_urls', 'description', 'posted_at']));
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'image_urls' => 'array',
            'posted_at' => 'date:Y-m-d',
        ];
    }
}
