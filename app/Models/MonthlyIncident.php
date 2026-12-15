<?php

namespace App\Models;

use Database\Factories\MonthlyIncidentFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MonthlyIncident extends Model
{
    /** @use HasFactory<MonthlyIncidentFactory> */
    use HasFactory;

    /** @var array<int, string> */
    protected $fillable = [
        'year',
        'month',
        'top_incident',
        'incident_count',
    ];

    /** @var array<int, string> */
    public const MONTH_NAMES = [
        1 => 'Januari',
        2 => 'Februari',
        3 => 'Maret',
        4 => 'April',
        5 => 'Mei',
        6 => 'Juni',
        7 => 'Juli',
        8 => 'Agustus',
        9 => 'September',
        10 => 'Oktober',
        11 => 'November',
        12 => 'Desember',
    ];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'month' => 'integer',
            'incident_count' => 'integer',
        ];
    }

    public function hasNewerRecord(): bool
    {
        return self::query()
            ->where(function ($query): void {
                $query->where('year', '>', $this->year)
                    ->orWhere(function ($query): void {
                        $query->where('year', $this->year)
                            ->where('month', '>', $this->month);
                    });
            })
            ->exists();
    }
}
