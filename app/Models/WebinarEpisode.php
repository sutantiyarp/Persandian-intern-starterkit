<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WebinarEpisode extends Model
{
    use HasFactory;

    /**
     * @return Collection<int, self>
     */
    public static function cachedOrdered(): Collection
    {
        return static::orderBy('order', 'asc')->orderBy('id', 'desc')->get();
    }

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'slug',
        'edition_roman',
        'title',
        'date',
        'theme',
        'speaker',
        'mc',
        'moderator',
        'core_note',
        'thumbnail_url',
        'recording_url',
        'materials_url',
        'certificate_url',
        'topics',
        'order',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array<int, string>
     */
    protected $appends = [
        'editionRoman',
        'coreNote',
        'thumbnailUrl',
        'recordingUrl',
        'materialsUrl',
        'certificateUrl',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'topics' => 'array',
            'order' => 'integer',
        ];
    }

    public function getEditionRomanAttribute(?string $value): ?string
    {
        return $value ?? $this->getRawOriginal('edition_roman');
    }

    public function getCoreNoteAttribute(?string $value): ?string
    {
        return $value ?? $this->getRawOriginal('core_note');
    }

    public function getThumbnailUrlAttribute(?string $value): ?string
    {
        return $value ?? $this->getRawOriginal('thumbnail_url');
    }

    public function getRecordingUrlAttribute(?string $value): ?string
    {
        return $value ?? $this->getRawOriginal('recording_url');
    }

    public function getMaterialsUrlAttribute(?string $value): ?string
    {
        return $value ?? $this->getRawOriginal('materials_url');
    }

    public function getCertificateUrlAttribute(?string $value): ?string
    {
        return $value ?? $this->getRawOriginal('certificate_url');
    }
}
