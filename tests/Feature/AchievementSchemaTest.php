<?php

use App\Models\Achievement;
use App\Models\User;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

test('replaces legacy achievement rows and fields while preserving other tables', function () {
    $user = User::factory()->create();
    Schema::drop('achievements');
    $legacyMigration = require database_path('migrations/2026_09_21_000002_create_achievements_table.php');
    $legacyMigration->up();
    Schema::table('achievements', function (Blueprint $table) {
        $table->dropUnique(['slug']);
        $table->unique('slug', 'achievements_slug_key');
        $table->index('title', 'idx_achievements_title');
    });
    DB::table('achievements')->insert([
        'slug' => 'old-card',
        'category_badge' => 'Nasional',
        'period_badge' => '2025',
        'title' => 'Old card',
        'description' => 'Old description',
        'issuer_label' => 'Issuer',
        'issuer_value' => 'Old issuer',
        'image_url' => 'https://example.test/old.jpg',
    ]);
    $migration = require database_path('migrations/2026_11_03_034553_reshape_achievements_for_instagram_posts.php');

    $migration->up();

    $this->assertDatabaseEmpty('achievements');
    $this->assertModelExists($user);
    expect(Schema::getColumnListing('achievements'))->toEqualCanonicalizing([
        'id', 'image_url', 'description', 'posted_at', 'created_at', 'updated_at',
    ]);
    $post = Achievement::factory()->create(['posted_at' => '2026-11-03']);
    $this->assertModelExists($post);
});
