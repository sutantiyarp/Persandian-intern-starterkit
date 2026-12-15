<?php

use App\Models\Regulation;
use App\Models\User;
use Database\Seeders\RegulationSeeder;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

test('guests cannot manage regulations', function (string $method, string $routeName) {
    $regulation = Regulation::factory()->create();

    $this->{$method}(route($routeName, $regulation->id), [])
        ->assertRedirect(route('login'));

    $this->assertDatabaseCount('regulations', 1);
    $this->assertDatabaseHas('regulations', ['id' => $regulation->id, 'title' => $regulation->title]);
})->with([
    'list' => ['get', 'admin.regulations.index'],
    'create' => ['post', 'admin.regulations.store'],
    'update' => ['put', 'admin.regulations.update'],
    'delete' => ['delete', 'admin.regulations.destroy'],
]);

test('creates a regulation with details and makes it available on the public portal', function () {
    $data = Regulation::factory()->raw([
        'title' => 'Regulasi Keamanan Informasi',
        'key_points' => ['Poin pertama.', 'Poin kedua.'],
        'is_regional' => true,
    ]);

    $this->actingAs(User::factory()->create())
        ->post(route('admin.regulations.store'), $data)
        ->assertRedirect(route('admin.regulations.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('regulations', ['title' => 'Regulasi Keamanan Informasi', 'file_url' => $data['file_url']]);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page
        ->has('regulations', 1)
        ->where('regulations.0.title', 'Regulasi Keamanan Informasi')
        ->where('regulations.0.key_points', ['Poin pertama.', 'Poin kedua.'])
        ->where('regulations.0.is_regional', true));
});

test('updates every editable field and automatically resolves local document size', function () {
    $regulation = Regulation::factory()->create();
    $data = Regulation::factory()->raw([
        'title' => 'Judul baru', 'description' => 'Deskripsi baru', 'badge' => 'Kategori baru',
        'file_meta' => null, 'key_points_title' => null, 'key_points' => [],
        'file_url' => '/documents/uu-no-1-tahun-2024-ite.pdf',
        'download_label' => 'Buka dokumen', 'is_regional' => true, 'sort_order' => 2,
    ]);

    $this->actingAs(User::factory()->create())
        ->put(route('admin.regulations.update', $regulation), $data)
        ->assertRedirect(route('admin.regulations.index'))
        ->assertSessionHasNoErrors();

    expect($regulation->fresh()->only(array_keys($data)))->toBe([
        ...$data,
        'file_meta' => 'PDF • 2.1 MB',
    ]);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page
        ->where('regulations.0.title', 'Judul baru')
        ->where('regulations.0.file_meta', 'PDF • 2.1 MB')
        ->where('regulations.0.key_points', [])
        ->where('regulations.0.file_url', '/documents/uu-no-1-tahun-2024-ite.pdf'));
});

test('automatically detects document size for local and remote PDFs via document-meta endpoint', function () {
    Http::preventStrayRequests();
    Http::fake([
        'https://jdih.jatimprov.go.id/regulasi.pdf' => Http::response('', 200, [
            'Content-Length' => (string) (512 * 1024),
        ]),
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->postJson(route('admin.regulations.document-meta'), [
            'file_url' => '/documents/permenpan-rb-no-5-tahun-2020.pdf',
        ])
        ->assertOk()
        ->assertExactJson([
            'file_meta' => 'PDF • 795 KB',
            'detected' => true,
        ]);

    $this->actingAs($user)
        ->postJson(route('admin.regulations.document-meta'), [
            'file_url' => 'https://jdih.jatimprov.go.id/regulasi.pdf',
        ])
        ->assertOk()
        ->assertExactJson([
            'file_meta' => 'PDF • 512 KB',
            'detected' => true,
        ]);

    Http::assertSentCount(1);
});

test('deletes only the selected regulation from the database and public portal', function () {
    $regulation = Regulation::factory()->create();
    $remaining = Regulation::factory()->create();

    $this->actingAs(User::factory()->create())
        ->delete(route('admin.regulations.destroy', $regulation))
        ->assertRedirect(route('admin.regulations.index'));

    $this->assertModelMissing($regulation);
    $this->assertModelExists($remaining);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page
        ->has('regulations', 1)->where('regulations.0.id', $remaining->id));
});

test('admin and public pages use the configured order with a stable id tie break', function () {
    $last = Regulation::factory()->create(['sort_order' => 8]);
    $first = Regulation::factory()->create(['sort_order' => 2]);
    $second = Regulation::factory()->create(['sort_order' => 2]);
    $this->actingAs(User::factory()->create());

    $this->get(route('admin.regulations.index'))->assertInertia(fn (Assert $page) => $page
        ->component('admin/regulations/index')
        ->where('regulations.0.id', $first->id)
        ->where('regulations.1.id', $second->id)
        ->where('regulations.2.id', $last->id));
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page
        ->where('regulations.0.id', $first->id)
        ->where('regulations.1.id', $second->id)
        ->where('regulations.2.id', $last->id));
});

test('requires the fields needed to publish a regulation', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.regulations.store'), [])
        ->assertSessionHasErrors(['title', 'description', 'badge', 'key_points', 'file_url', 'download_label', 'is_regional', 'sort_order']);

    $this->assertDatabaseEmpty('regulations');
});

test('rejects unsafe document links and invalid regulation values without changing data', function (string $method, string $field, mixed $value) {
    $regulation = Regulation::factory()->create();
    $original = $regulation->getRawOriginal();
    $payload = [...$regulation->toArray(), $field => $value];
    $routeName = $method === 'post' ? 'admin.regulations.store' : 'admin.regulations.update';

    $this->actingAs(User::factory()->create())
        ->{$method}(route($routeName, $regulation->id), $payload)
        ->assertSessionHasErrors($field === 'key_points' && $value === [''] ? 'key_points.0' : $field);

    $this->assertDatabaseCount('regulations', 1);
    $this->assertDatabaseHas('regulations', $original);
})->with(['post', 'put'])->with([
    'script URL' => ['file_url', 'javascript:alert(1)'],
    'protocol relative URL' => ['file_url', '//example.test/document.pdf'],
    'local traversal' => ['file_url', '/documents/../secret.pdf'],
    'encoded traversal' => ['file_url', '/documents/%2e%2e/secret.pdf'],
    'non document local path' => ['file_url', '/admin/dashboard'],
    'insecure URL' => ['file_url', 'http://example.test/document.pdf'],
    'oversized title' => ['title', str_repeat('a', 256)],
    'negative order' => ['sort_order', -1],
    'order above total plus one' => ['sort_order', 3],
    'fractional order' => ['sort_order', 1.5],
    'invalid regional flag' => ['is_regional', 'maybe'],
    'too many points' => ['key_points', array_fill(0, 21, 'Poin')],
    'empty point' => ['key_points', ['']],
]);

test('returns not found for an unknown regulation', function (string $method) {
    $this->actingAs(User::factory()->create())
        ->{$method}(route($method === 'put' ? 'admin.regulations.update' : 'admin.regulations.destroy', 999999), Regulation::factory()->raw())
        ->assertNotFound();
})->with(['put', 'delete']);

test('imports the existing regulations without duplicating or overwriting admin edits', function () {
    $this->seed(RegulationSeeder::class);
    $regulation = Regulation::firstOrFail();
    $regulation->update(['description' => 'Perubahan oleh admin.']);

    $this->seed(RegulationSeeder::class);

    $this->assertDatabaseCount('regulations', 5);
    $this->assertDatabaseHas('regulations', ['id' => $regulation->id, 'description' => 'Perubahan oleh admin.']);
    $this->assertDatabaseHas('regulations', ['title' => 'Pergub Jawa Timur No. 72 Tahun 2023', 'is_regional' => true, 'sort_order' => 5]);
});
