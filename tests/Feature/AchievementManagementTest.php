<?php

use App\Models\Achievement;
use App\Models\User;
use Database\Seeders\AchievementSlidesSeeder;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

test('imports all eight slides from a large instagram carousel payload', function () {
    Http::preventStrayRequests();
    $images = array_map(fn (int $index) => 'https://scontent.cdninstagram.com/post/slide-'.$index.'.jpg?signature='.str_repeat('a', 900), range(1, 8));
    $context = json_encode(['gql_data' => ['shortcode_media' => [
        '__typename' => 'GraphSidecar',
        'edge_sidecar_to_children' => ['edges' => array_map(fn (string $url) => ['node' => [
            'display_url' => $url,
            'display_resources' => array_fill(0, 4, ['src' => $url]),
        ]], $images)],
    ]]]);
    Http::fake([
        'https://www.instagram.com/p/Dfb4wpuj8Q2/' => Http::response('<meta property="og:image" content="https://example.test/cover.jpg">'),
        'https://www.instagram.com/p/Dfb4wpuj8Q2/embed/captioned/' => Http::response('<script>'.json_encode(['isSidecar' => true, 'contextJSON' => $context]).'</script>'),
    ]);

    $this->actingAs(User::factory()->create())
        ->postJson(route('admin.achievements.instagram-preview'), ['post_url' => 'https://www.instagram.com/p/Dfb4wpuj8Q2/?img_index=8'])
        ->assertOk()
        ->assertJsonCount(8, 'image_urls')
        ->assertJsonPath('image_urls', $images)
        ->assertJsonPath('image_url', $images[0]);

    Http::assertSentCount(2);
});

test('does not label an incomplete carousel import as a single photo', function (string $embed) {
    Http::preventStrayRequests();
    Http::fake([
        'https://www.instagram.com/p/Dfb4wpuj8Q2/' => Http::response('<meta property="og:image" content="https://example.test/cover.jpg">'),
        'https://www.instagram.com/p/Dfb4wpuj8Q2/embed/captioned/' => Http::response($embed),
    ]);

    $this->actingAs(User::factory()->create())
        ->postJson(route('admin.achievements.instagram-preview'), ['post_url' => 'https://www.instagram.com/p/Dfb4wpuj8Q2/?img_index=8'])
        ->assertUnprocessable()
        ->assertJsonPath('message', 'Postingan ini memiliki beberapa slide, tetapi seluruh fotonya belum berhasil diambil. Silakan coba Ambil Data IG kembali.')
        ->assertJsonMissingPath('image_urls');

    Http::assertSentCount(2);
    $this->assertDatabaseEmpty('achievements');
})->with([
    'missing context' => ['<script>{"isSidecar":true}</script>'],
    'broken context' => ['<script>{"isSidecar":true,"contextJSON":"incomplete'],
    'invalid inner json' => ['<script>'.json_encode(['isSidecar' => true, 'contextJSON' => 'invalid json']).'</script>'],
    'non object context' => ['<script>'.json_encode(['isSidecar' => true, 'contextJSON' => '123']).'</script>'],
    'unsafe slide' => ['<script>'.json_encode(['isSidecar' => true, 'contextJSON' => json_encode(['gql_data' => ['shortcode_media' => [
        'edge_sidecar_to_children' => ['edges' => [
            ['node' => ['display_url' => 'https://example.test/photo.jpg']],
            ['node' => ['display_url' => 'javascript:alert(1)']],
        ]],
    ]]])]).'</script>'],
]);

test('adds slides to existing posts while preserving edited descriptions dates and unrelated records', function () {
    $achievement = Achievement::factory()->create([
        'image_url' => 'https://old.cdninstagram.com/v/t51.82787-15/876451483_18210400129372391_332291205633257494_n.jpg?expired=1',
        'description' => 'Deskripsi pilihan admin.',
        'posted_at' => '2026-10-29',
    ]);
    $other = Achievement::factory()->create();
    $originalOther = $other->fresh()->getRawOriginal();

    $this->seed(AchievementSlidesSeeder::class);

    $this->assertDatabaseCount('achievements', 2);
    $this->assertDatabaseHas('achievements', ['id' => $achievement->id, 'description' => 'Deskripsi pilihan admin.', 'posted_at' => '2026-10-29']);
    expect($achievement->fresh()->image_urls)->toHaveCount(6);
    expect($other->fresh()->getRawOriginal())->toBe($originalOther);
});

test('stores ordered instagram slides and exposes them on the public portal without changing the caption', function () {
    $images = ['https://example.test/slide-1.jpg', 'https://example.test/slide-2.jpg'];
    $data = Achievement::factory()->raw(['image_urls' => $images]);

    $this->actingAs(User::factory()->create())
        ->post(route('admin.achievements.store'), $data)
        ->assertRedirect(route('admin.achievements.index'))
        ->assertSessionHasNoErrors();

    $achievement = Achievement::sole();
    expect($achievement->image_urls)->toBe($images);
    $this->assertDatabaseHas('achievements', ['id' => $achievement->id, 'description' => $data['description'], 'posted_at' => $data['posted_at']]);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('achievements.0.image_urls', $images));

    $this->put(route('admin.achievements.update', $achievement), [...$data, 'image_urls' => []])
        ->assertRedirect(route('admin.achievements.index'))->assertSessionHasNoErrors();
    expect($achievement->fresh()->image_urls)->toBe([]);
});

test('rejects invalid slide collections', function (mixed $images, string $error) {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.achievements.store'), Achievement::factory()->raw(['image_urls' => $images]))
        ->assertSessionHasErrors($error);

    $this->assertDatabaseEmpty('achievements');
})->with([
    'unsafe slide' => [['javascript:alert(1)'], 'image_urls.0'],
    'too many slides' => [array_map(fn (int $index) => "https://example.test/{$index}.jpg", range(1, 21)), 'image_urls'],
    'duplicate slide' => [['https://example.test/1.jpg', 'https://example.test/1.jpg'], 'image_urls.0'],
    'non list' => [['slide' => 'https://example.test/1.jpg'], 'image_urls'],
]);

test('extracts every carousel slide in source order from the instagram embed', function () {
    Http::preventStrayRequests();
    $images = ['https://example.test/first.jpg', 'https://example.test/second.jpg'];
    $context = json_encode(['gql_data' => ['shortcode_media' => [
        'edge_sidecar_to_children' => ['edges' => array_map(fn (string $url) => ['node' => ['display_url' => $url]], $images)],
    ]]]);
    Http::fake([
        'https://www.instagram.com/p/DfGwukZE2Of/' => Http::response('<meta property="og:image" content="https://example.test/fallback.jpg">'),
        'https://www.instagram.com/p/DfGwukZE2Of/embed/captioned/' => Http::response('<script>'.json_encode(['contextJSON' => $context]).'</script>'),
    ]);

    $this->actingAs(User::factory()->create())
        ->postJson(route('admin.achievements.instagram-preview'), ['post_url' => 'https://www.instagram.com/p/DfGwukZE2Of/'])
        ->assertOk()->assertJsonPath('image_url', $images[0])->assertJsonPath('image_urls', $images);

    Http::assertSentCount(2);
});

test('guests cannot read or change admin achievement data', function (string $method, string $routeName) {
    $achievement = Achievement::factory()->create();

    $this->{$method}(route($routeName, $achievement->id), [])
        ->assertRedirect(route('login'));

    $this->assertDatabaseCount('achievements', 1);
    $this->assertDatabaseHas('achievements', ['id' => $achievement->id, 'description' => $achievement->description]);
})->with([
    'list' => ['get', 'admin.achievements.index'],
    'create' => ['post', 'admin.achievements.store'],
    'update' => ['put', 'admin.achievements.update'],
    'delete' => ['delete', 'admin.achievements.destroy'],
]);

test('updates the image description and posting date', function () {
    $achievement = Achievement::factory()->create();
    $changes = [
        'image_url' => 'https://scontent.cdninstagram.com/updated.jpg',
        'description' => 'Deskripsi postingan yang diperbarui.',
        'posted_at' => '2026-10-30',
    ];

    $this->actingAs(User::factory()->create())
        ->put(route('admin.achievements.update', $achievement), $changes)
        ->assertRedirect(route('admin.achievements.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('achievements', ['id' => $achievement->id, ...$changes]);
});

test('deletes only the selected post', function () {
    $achievement = Achievement::factory()->create();
    $other = Achievement::factory()->create();

    $this->actingAs(User::factory()->create())
        ->delete(route('admin.achievements.destroy', $achievement))
        ->assertRedirect(route('admin.achievements.index'));

    $this->assertModelMissing($achievement);
    $this->assertModelExists($other);
});

test('requires all three post fields', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.achievements.store'), [])
        ->assertSessionHasErrors([
            'image_url' => 'URL gambar wajib diisi.',
            'description' => 'Deskripsi wajib diisi.',
            'posted_at' => 'Tanggal postingan wajib diisi.',
        ]);

    $this->assertDatabaseEmpty('achievements');
});

test('rejects invalid post values without persisting changes', function (string $method, string $field, string $value, string $message) {
    $achievement = Achievement::factory()->create();
    $original = $achievement->getRawOriginal();
    $payload = [...$achievement->toArray(), $field => $value];
    $routeName = $method === 'post' ? 'admin.achievements.store' : 'admin.achievements.update';

    $this->actingAs(User::factory()->create())
        ->{$method}(route($routeName, $achievement->id), $payload)
        ->assertSessionHasErrors([$field => $message]);

    $this->assertDatabaseCount('achievements', 1);
    $this->assertDatabaseHas('achievements', ['id' => $achievement->id, ...$original]);
})->with(['post', 'put'])->with([
    'invalid URL' => ['image_url', 'not-a-url', 'Masukkan URL gambar HTTPS yang valid.'],
    'unsafe URL' => ['image_url', 'javascript:alert(1)', 'Masukkan URL gambar HTTPS yang valid.'],
    'oversized URL' => ['image_url', 'https://example.test/'.str_repeat('a', 8192), 'URL gambar maksimal 8192 karakter.'],
    'empty description' => ['description', ' ', 'Deskripsi wajib diisi.'],
    'oversized description' => ['description', str_repeat('a', 10001), 'Deskripsi maksimal 10000 karakter.'],
    'invalid date' => ['posted_at', '2026-02-30', 'Tanggal postingan harus berupa tanggal yang valid (YYYY-MM-DD).'],
    'wrong date format' => ['posted_at', '03/11/2026', 'Tanggal postingan harus berupa tanggal yang valid (YYYY-MM-DD).'],
]);

test('shows the new post fields ordered by posting date in admin and dashboard', function () {
    $older = Achievement::factory()->create(['posted_at' => '2026-10-01']);
    $newer = Achievement::factory()->create(['posted_at' => '2026-11-02']);
    $this->actingAs(User::factory()->create());

    $this->get(route('admin.achievements.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/achievements/index')
            ->has('achievements', 2)
            ->where('achievements.0.id', $newer->id)
            ->where('achievements.0.posted_at', '2026-11-02')
            ->where('achievements.1.id', $older->id));

    $this->get(route('dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('totalAchievements', 2)
            ->where('latestAchievements.0.description', $newer->description)
            ->where('latestAchievements.0.posted_at', '2026-11-02')
            ->where('latestAchievements.1.id', $older->id));
});

test('extracts slide 1 image, date, and cleaned caption from instagram post link', function () {
    Http::fake([
        'https://www.instagram.com/p/DfHBn7szm8a/' => Http::response(
            '<html><head>'
            .'<meta property="og:image" content="https://scontent.cdninstagram.com/v/t51.82787-15/fallback.jpg" />'
            .'<meta property="og:description" content="590 likes, 18 comments - khofifah.ip on October 29, 2026: &quot;Gubernur Jawa Timur meraih penghargaan AMSI.&#10;&#10;#JatimBisa #OptimisJatimBangkit&quot;." />'
            .'</head></html>',
            200
        ),
        'https://www.instagram.com/p/DfHBn7szm8a/embed/captioned/' => Http::response(
            '<html><body>https:\/\/scontent.cdninstagram.com\/v\/t51.82787-15\/slide1_full.jpg?stp=dst-jpg_e35_tt6\u0026_nc_cat=105</body></html>',
            200
        ),
    ]);

    $this->actingAs(User::factory()->create())
        ->postJson(route('admin.achievements.instagram-preview'), [
            'post_url' => 'https://www.instagram.com/p/DfHBn7szm8a/?img_index=2',
        ])
        ->assertOk()
        ->assertJson([
            'image_url' => 'https://scontent.cdninstagram.com/v/t51.82787-15/slide1_full.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105',
            'posted_at' => '2026-10-29',
            'description' => 'Gubernur Jawa Timur meraih penghargaan AMSI.',
        ]);
});
