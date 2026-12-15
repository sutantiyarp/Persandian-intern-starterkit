<?php

namespace Database\Factories;

use App\Models\Regulation;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Regulation> */
class RegulationFactory extends Factory
{
    /** @return array{title: string, description: string, badge: string, file_meta: string, key_points_title: string, key_points: list<string>, file_url: string, download_label: string, is_regional: bool, sort_order: int} */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(),
            'description' => fake()->paragraph(),
            'badge' => 'Regulasi Nasional',
            'file_meta' => 'PDF',
            'key_points_title' => 'Poin Kunci:',
            'key_points' => [fake()->sentence()],
            'file_url' => 'https://example.test/regulasi.pdf',
            'download_label' => 'Unduh PDF',
            'is_regional' => false,
            'sort_order' => 1,
        ];
    }
}
