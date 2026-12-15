<?php

namespace Database\Seeders;

use App\Models\Achievement;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AchievementSlidesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        /** @var list<array{image_url: string, image_urls: list<string>}> $posts */
        $posts = json_decode(file_get_contents(__DIR__.'/instagram-achievements.json'), true, 512, JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($posts): void {
            foreach (Achievement::all() as $achievement) {
                $currentPath = parse_url($achievement->image_url, PHP_URL_PATH);
                foreach ($posts as $post) {
                    foreach ($post['image_urls'] as $imageUrl) {
                        if (parse_url($imageUrl, PHP_URL_PATH) === $currentPath) {
                            $achievement->update(['image_url' => $imageUrl, 'image_urls' => $post['image_urls']]);

                            continue 3;
                        }
                    }
                }
            }
        });
    }
}
