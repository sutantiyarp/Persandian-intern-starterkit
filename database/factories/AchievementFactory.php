<?php

namespace Database\Factories;

use App\Models\Achievement;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Achievement> */
class AchievementFactory extends Factory
{
    /** @return array{image_url: string, description: string, posted_at: string} */
    public function definition(): array
    {
        return [
            'image_url' => 'https://images.example.test/'.fake()->uuid().'.jpg',
            'description' => fake()->paragraph(),
            'posted_at' => fake()->dateTimeBetween('2025-01-01', '2026-11-01')->format('Y-m-d'),
        ];
    }
}
