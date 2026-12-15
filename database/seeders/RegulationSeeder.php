<?php

namespace Database\Seeders;

use App\Models\Regulation;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RegulationSeeder extends Seeder
{
    public function run(): void
    {
        /** @var list<array<string, mixed>> $regulations */
        $regulations = json_decode(file_get_contents(__DIR__.'/regulations.json'), true, 512, JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($regulations): void {
            foreach ($regulations as $regulation) {
                Regulation::firstOrCreate(['title' => $regulation['title']], $regulation);
            }
        });
    }
}
