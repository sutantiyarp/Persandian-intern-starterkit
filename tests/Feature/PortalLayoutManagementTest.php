<?php

use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Client\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

test('only admins can edit or save portal header and footer', function (string $method, string $route) {
    $this->{$method}(route($route), [])->assertRedirect(route('login'));
    $this->actingAs(User::factory()->create(['role' => 'guest']))->{$method}(route($route), [])->assertForbidden();

    $this->assertDatabaseMissing('settings', ['key' => Setting::PortalLayoutKey]);
})->with([['get', 'admin.portal-layout.edit'], ['put', 'admin.portal-layout.update']]);

test('header footer defaults appear in the editor without creating a setting', function () {
    $this->actingAs(User::factory()->create())->get(route('admin.portal-layout.edit'))
        ->assertInertia(fn (Assert $page) => $page->component('admin/portal-layout/edit')
            ->where('content.brand', 'Persandian')->has('content.header_links', 4)->has('content.quick_links', 5)
            ->where('content.email', 'csirt@jatimprov.go.id'));

    $this->assertDatabaseMissing('settings', ['key' => Setting::PortalLayoutKey]);
});

test('saving header footer content and added links refreshes public content immediately', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('portalLayout.brand', 'Persandian'));
    $content = Setting::defaultPortalLayout();
    $content['brand'] = 'Portal Baru';
    $content['use_logo'] = false;
    $content['logo_url'] = 'https://example.test/logo.png';
    $content['guide_label'] = 'Panduan Peserta';
    $content['description'] = 'Informasi magang terbaru.';
    $content['header_links'][] = ['label' => 'Situs Resmi', 'url' => 'https://example.test'];
    $content['quick_links'] = [];
    $content['reference_links'] = [['label' => 'Referensi', 'url' => '#csirt']];
    $content['email'] = 'help@example.test';
    $content['address'] = 'Alamat yang diperbarui';

    $this->put(route('admin.portal-layout.update'), ['content' => $content])
        ->assertRedirect(route('admin.portal-layout.edit'))->assertSessionHasNoErrors();

    expect(json_decode(Setting::where('key', Setting::PortalLayoutKey)->sole()->value, true))->toBe($content);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('portalLayout', $content));
    $this->get(route('admin.portal-layout.edit'))->assertInertia(fn (Assert $page) => $page->where('content', $content));
});

test('invalid header footer input does not replace saved content', function (string $path, mixed $value, string $error) {
    $saved = Setting::defaultPortalLayout();
    Setting::create(['key' => Setting::PortalLayoutKey, 'value' => json_encode($saved)]);
    $content = $saved;
    data_set($content, $path, $value);

    $this->actingAs(User::factory()->create())->put(route('admin.portal-layout.update'), ['content' => $content])
        ->assertSessionHasErrors($error);

    expect(Setting::portalLayout())->toBe($saved);
})->with([
    'empty brand' => ['brand', '', 'content.brand'],
    'long title' => ['quick_title', str_repeat('a', 101), 'content.quick_title'],
    'invalid email' => ['email', 'not-an-email', 'content.email'],
    'unsafe logo' => ['logo_url', 'javascript:alert(1)', 'content.logo_url'],
    'invalid logo flag' => ['use_logo', 'yes', 'content.use_logo'],
    'long description' => ['description', str_repeat('a', 2001), 'content.description'],
    'javascript link' => ['header_links.0.url', 'javascript:alert(1)', 'content.header_links.0.url'],
    'insecure link' => ['quick_links.0.url', 'http://example.test', 'content.quick_links.0.url'],
    'protocol relative link' => ['reference_links.0.url', '//example.test', 'content.reference_links.0.url'],
    'unexpected URL array' => ['header_links.0.url', ['https://example.test'], 'content.header_links.0.url'],
    'missing link label' => ['header_links.0.label', '', 'content.header_links.0.label'],
    'too many links' => ['header_links', array_fill(0, 13, ['label' => 'Link', 'url' => '#profil']), 'content.header_links'],
    'unexpected attribute' => ['html', '<script>alert(1)</script>', 'content'],
]);

test('admins can upload a logo while preserving empty link lists in multipart content', function (string $name, string $image) {
    config()->set('services.supabase', ['url' => 'https://supabase.test', 'service_role_key' => 'test-key', 'storage_bucket' => 'portal-assets']);
    Http::preventStrayRequests();
    Http::fake(['https://supabase.test/storage/v1/object/portal-assets/logos/*' => Http::response([], 200)]);
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('portalLayout.logo_url', null));
    $content = Setting::defaultPortalLayout();
    $content['header_links'] = [];
    $content['quick_links'] = [];
    $content['reference_links'] = [];
    $content['brand'] = 'Logo Baru';
    $content['logo_url'] = 'https://example.test/old-logo.png';

    $this->post(route('admin.portal-layout.update'), [
        '_method' => 'put', 'content' => json_encode($content), 'logo_file' => UploadedFile::fake()->createWithContent($name, base64_decode($image)),
    ])->assertRedirect(route('admin.portal-layout.edit'))->assertSessionHasNoErrors();

    $saved = json_decode(Setting::where('key', Setting::PortalLayoutKey)->sole()->value, true);
    expect($saved['logo_url'])->toStartWith('https://supabase.test/storage/v1/object/public/portal-assets/logos/');
    expect($saved['use_logo'])->toBeTrue();
    expect($saved['header_links'])->toBe([]);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('portalLayout.logo_url', $saved['logo_url'])->where('portalLayout.brand', 'Logo Baru'));
    $this->get(route('admin.portal-layout.edit'))->assertInertia(fn (Assert $page) => $page->where('content.logo_url', $saved['logo_url']));
    Http::assertSent(fn (Request $request) => $request->method() === 'POST'
        && str_starts_with($request->url(), 'https://supabase.test/storage/v1/object/portal-assets/logos/'));
})->with([
    'PNG' => ['logo.png', 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLxXQAAAABJRU5ErkJggg=='],
    'JPG' => ['logo.jpg', '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAF//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABBQJ//8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAwEBPwF//8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAgEBPwF//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQAGPwJ//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPyF//9oADAMBAAIAAwAAABD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/EB//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/EB//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/EB//2Q=='],
]);

test('multipart saves without a file preserve the existing logo and empty arrays', function () {
    Http::preventStrayRequests();
    $content = Setting::defaultPortalLayout();
    $content['logo_url'] = 'https://example.test/current.png';
    $content['quick_links'] = [];
    Setting::create(['key' => Setting::PortalLayoutKey, 'value' => json_encode($content)]);
    $content['brand'] = 'Nama Baru';

    $this->actingAs(User::factory()->create())->post(route('admin.portal-layout.update'), ['_method' => 'put', 'content' => json_encode($content), 'logo_file' => ''])
        ->assertSessionHasNoErrors();

    expect(Setting::portalLayout())->toBe($content);
    Http::assertNothingSent();
});

test('invalid logo uploads are rejected without changing the saved logo', function (string $kind) {
    Http::preventStrayRequests();
    $saved = Setting::defaultPortalLayout();
    $saved['logo_url'] = 'https://example.test/current.png';
    Setting::create(['key' => Setting::PortalLayoutKey, 'value' => json_encode($saved)]);
    $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLxXQAAAABJRU5ErkJggg==');
    $file = match ($kind) {
        'oversized' => UploadedFile::fake()->createWithContent('logo.png', $png)->size(5121),
        'wrong extension' => UploadedFile::fake()->createWithContent('logo.php', $png),
        'SVG' => UploadedFile::fake()->createWithContent('logo.svg', '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'),
        default => UploadedFile::fake()->createWithContent('logo.png', 'This is not an image.')->mimeType('text/plain'),
    };

    $this->actingAs(User::factory()->create())->post(route('admin.portal-layout.update'), ['_method' => 'put', 'content' => json_encode($saved), 'logo_file' => $file])
        ->assertSessionHasErrors(['logo_file' => $kind === 'oversized' ? 'Ukuran logo maksimal 5 MB.' : 'Gunakan file logo berformat JPG atau PNG.']);

    expect(Setting::portalLayout())->toBe($saved);
    Http::assertNothingSent();
})->with(['oversized', 'wrong extension', 'SVG', 'fake image']);

test('failed storage uploads do not change any saved header footer information', function () {
    config()->set('services.supabase', ['url' => 'https://supabase.test', 'service_role_key' => 'test-key', 'storage_bucket' => 'portal-assets']);
    Http::preventStrayRequests();
    Http::fake(['https://supabase.test/storage/v1/object/portal-assets/logos/*' => Http::response([], 503)]);
    $saved = Setting::defaultPortalLayout();
    $saved['logo_url'] = 'https://example.test/current.png';
    Setting::create(['key' => Setting::PortalLayoutKey, 'value' => json_encode($saved)]);
    $content = $saved;
    $content['brand'] = 'Should not be saved';

    $this->actingAs(User::factory()->create())->from(route('admin.portal-layout.edit'))->post(route('admin.portal-layout.update'), [
        '_method' => 'put', 'content' => json_encode($content),
        'logo_file' => UploadedFile::fake()->createWithContent('logo.png', base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLxXQAAAABJRU5ErkJggg==')),
    ])->assertRedirect(route('admin.portal-layout.edit'))->assertSessionHasErrors(['logo_file' => 'Logo gagal diunggah ke Supabase Storage. Periksa koneksi lalu coba lagi.']);

    expect(Setting::portalLayout())->toBe($saved);
    Http::assertSentCount(1);
});

test('malformed multipart content is rejected before uploading a logo', function () {
    Http::preventStrayRequests();

    $this->actingAs(User::factory()->create())->post(route('admin.portal-layout.update'), ['_method' => 'put', 'content' => '{broken'])
        ->assertSessionHasErrors('content');

    $this->assertDatabaseMissing('settings', ['key' => Setting::PortalLayoutKey]);
    Http::assertNothingSent();
});
