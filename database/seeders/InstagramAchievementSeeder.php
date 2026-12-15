<?php

namespace Database\Seeders;

use App\Models\Achievement;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InstagramAchievementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        /** @var list<array{code: string, source_url: string, image_url: string, image_urls?: list<string>, posted_at: string, description: string}> $posts */
        $posts = json_decode(file_get_contents(__DIR__.'/instagram-achievements.json'), true, 512, JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($posts): void {
            foreach ($posts as $post) {
                Achievement::updateOrCreate([
                    'description' => $post['description'],
                    'posted_at' => $post['posted_at'],
                ], [
                    'image_url' => $post['image_url'],
                    'image_urls' => $post['image_urls'] ?? [$post['image_url']],
                ]);
            }
        });

        $this->command?->info(count($posts).' postingan Instagram berhasil dimasukkan atau diperbarui.');
    }
}
