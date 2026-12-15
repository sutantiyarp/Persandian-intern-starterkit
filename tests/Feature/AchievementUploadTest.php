<?php

use App\Models\Achievement;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;

test('saves an Instagram image URL and caption without uploading or fetching the image', function () {
    Http::preventStrayRequests();
    $post = [
        'image_url' => 'https://scontent.cdninstagram.com/v/t51.2885-15/post.jpg?token='.str_repeat('a', 500),
        'description' => "Penghargaan keamanan informasi.\nDokumentasi kegiatan persandian.",
        'posted_at' => '2026-11-02',
    ];

    $this->actingAs(User::factory()->create())
        ->post(route('admin.achievements.store'), $post)
        ->assertRedirect(route('admin.achievements.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('achievements', $post);
    Http::assertNothingSent();
});

test('rejects a legacy photo upload and leaves the book unchanged', function () {
    Http::preventStrayRequests();
    $post = Achievement::factory()->raw();
    $post['photo_file'] = UploadedFile::fake()->createWithContent(
        'prestasi.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLxXQAAAABJRU5ErkJggg=='),
    );

    $this->actingAs(User::factory()->create())
        ->post(route('admin.achievements.store'), $post)
        ->assertSessionHasErrors(['photo_file' => 'Gunakan URL gambar Instagram untuk postingan ini.']);

    $this->assertDatabaseEmpty('achievements');
    Http::assertNothingSent();
});
