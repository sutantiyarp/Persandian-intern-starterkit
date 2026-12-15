<?php

namespace Database\Factories;

use App\Models\MonthlyIncident;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MonthlyIncident>
 */
class MonthlyIncidentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'year' => fake()->numberBetween(2020, 2030),
            'month' => fake()->numberBetween(1, 12),
            'top_incident' => fake()->randomElement(['Phishing', 'Malware', 'Web Defacement', 'DDoS']),
            'incident_count' => fake()->numberBetween(1, 100),
        ];
    }
}
