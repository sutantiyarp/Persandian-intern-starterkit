<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Setting::updateOrCreate(
            ['key' => 'app_logo_url'],
            [
                'value' => '/images/persandian%20starter%20kit%20white.png',
            ]
        );
    }
}
