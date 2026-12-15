<?php

use App\Models\User;
use App\Models\WebinarEpisode;
use Illuminate\Http\Client\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;

test('automatically assigns the next Roman-numeral edition to a new webinar', function () {
    WebinarEpisode::create([
        'slug' => 'edisi-i-materi-awal',
        'edition_roman' => 'I',
        'title' => 'Materi Awal',
        'date' => '1 Jan 2026',
        'theme' => 'Tema awal',
        'speaker' => 'Narasumber Awal',
        'core_note' => 'Rangkuman awal',
        'thumbnail_url' => '/images/webinar/poster-awal.png',
    ]);

    $response = $this->actingAs(User::factory()->create())->post(route('admin.webinars.store'), [
        'edition_roman' => 'XCV',
        'title' => 'Materi Baru',
        'date' => '2 Jan 2026',
        'theme' => 'Tema baru',
        'speaker' => 'Narasumber Baru',
        'core_note' => 'Rangkuman baru',
        'thumbnail_url' => '/images/webinar/poster-baru.png',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('webinar_episodes', [
        'edition_roman' => 'II',
        'title' => 'Materi Baru',
    ]);
});

test('displays the webinar archive when an episode exists', function () {
    WebinarEpisode::create([
        'slug' => 'edisi-i-materi-awal',
        'edition_roman' => 'I',
        'title' => 'Materi Awal',
        'date' => '1 Jan 2026',
        'theme' => 'Tema awal',
        'speaker' => 'Narasumber Awal',
        'core_note' => 'Rangkuman awal',
        'thumbnail_url' => '/images/webinar/poster-awal.png',
    ]);

    $this->actingAs(User::factory()->create())
        ->get(route('admin.webinars.index'))
        ->assertOk();
});

test('stores a taxonomy topic added by an authenticated administrator', function () {
    $response = $this->actingAs(User::factory()->create())->post(route('admin.webinar-topics.store'), [
        'topic' => 'Keamanan Aplikasi',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('settings', [
        'key' => 'webinar_topics',
        'value' => json_encode([
            'Data Pribadi & PDP',
            'Kecerdasan Artifisial (AI)',
            'Social Engineering',
            'Keamanan Jaringan',
            'Insiden & Forensik Digital',
            'Regulasi Siber',
            'Keamanan Aplikasi',
        ]),
    ]);
});

test('uploads a new webinar poster to Supabase Storage', function () {
    config()->set('services.supabase', [
        'url' => 'https://supabase.test',
        'service_role_key' => 'test-service-role-key',
        'storage_bucket' => 'portal-assets',
    ]);

    Http::preventStrayRequests();
    Http::fake([
        'https://supabase.test/storage/v1/object/portal-assets/webinars/*' => Http::response([], 200),
    ]);

    $response = $this->actingAs(User::factory()->create())->post(route('admin.webinars.store'), [
        'title' => 'Materi dengan Poster',
        'date' => '3 Jan 2026',
        'theme' => 'Tema keamanan informasi',
        'speaker' => 'Narasumber Webinar',
        'core_note' => 'Rangkuman materi webinar.',
        'poster_file' => UploadedFile::fake()->createWithContent(
            'poster.png',
            base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLxXQAAAABJRU5ErkJggg=='),
        ),
    ]);

    $response->assertRedirect();

    $webinar = WebinarEpisode::where('title', 'Materi dengan Poster')->firstOrFail();

    expect($webinar->thumbnail_url)->toStartWith('https://supabase.test/storage/v1/object/public/portal-assets/webinars/');

    Http::assertSent(fn (Request $request) => $request->method() === 'POST'
        && str_starts_with($request->url(), 'https://supabase.test/storage/v1/object/portal-assets/webinars/'));
});
