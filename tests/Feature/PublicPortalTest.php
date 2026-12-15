<?php

use App\Models\Achievement;
use App\Models\WebinarEpisode;
use Inertia\Testing\AssertableInertia as Assert;

it('renders empty public content collections without unused webinar data when the database is empty', function () {
    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->missing('webinarEpisodes')
            ->has('regulations', 0)
            ->has('achievements', 0));
});

it('renders achievement records without sending unused webinar records on the public portal', function () {
    WebinarEpisode::create([
        'slug' => 'materi-database',
        'edition_roman' => 'I',
        'title' => 'Materi dari Database',
        'date' => '27 Oct 2026',
        'theme' => 'Keamanan informasi',
        'speaker' => 'Narasumber',
        'core_note' => 'Rangkuman materi.',
        'thumbnail_url' => 'https://example.test/poster.png',
    ]);

    Achievement::factory()->create([
        'description' => 'Deskripsi prestasi.',
        'image_url' => 'https://example.test/prestasi.png',
        'posted_at' => '2026-10-27',
    ]);

    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->missing('webinarEpisodes')
            ->has('achievements', 1)
            ->where('achievements.0.description', 'Deskripsi prestasi.')
            ->where('achievements.0.image_url', 'https://example.test/prestasi.png')
            ->where('achievements.0.posted_at', '2026-10-27')
            ->missing('achievements.0.title'));
});

it('orders public book posts by posting date with newest ids first for the same date', function () {
    $older = Achievement::factory()->create(['posted_at' => '2026-10-01', 'created_at' => '2026-11-03']);
    $newer = Achievement::factory()->create(['posted_at' => '2026-11-01', 'created_at' => '2026-11-01']);
    $sameDate = Achievement::factory()->create(['posted_at' => '2026-11-01', 'created_at' => '2026-11-01']);

    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page
            ->has('achievements', 3)
            ->where('achievements.0.id', $sameDate->id)
            ->where('achievements.1.id', $newer->id)
            ->where('achievements.2.id', $older->id));
});
