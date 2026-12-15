<?php

use App\Models\Setting;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('only admins can access and save persandian services', function (string $method, string $name) {
    $this->{$method}(route($name), [])->assertRedirect(route('login'));
    $this->actingAs(User::factory()->create(['role' => 'guest']))->{$method}(route($name), [])->assertForbidden();

    $this->assertDatabaseMissing('settings', ['key' => Setting::PersandianServicesKey]);
})->with([['get', 'admin.persandian-services.edit'], ['put', 'admin.persandian-services.update']]);

test('the editor retains the three original boxes before anything is saved', function () {
    $this->actingAs(User::factory()->create())->get(route('admin.persandian-services.edit'))
        ->assertInertia(fn (Assert $page) => $page->component('admin/persandian-services/edit')
            ->where('content.title', 'Tugas, Fungsi & Layanan Bidang Persandian')
            ->where('content.badge', 'Dasar Hukum Penugasan')->has('content.cards', 3)
            ->where('content.cards.0.category', 'Fungsi Utama')->has('content.cards.0.items', 4)
            ->where('content.cards.1.category', 'Tugas Pokok')->where('content.cards.2.category', 'Layanan Digital')
            ->where('content.cards.2.items.0.title', 'Peringatan & Petunjuk Teknis:'));

    $this->assertDatabaseMissing('settings', ['key' => Setting::PersandianServicesKey]);
});

test('admins can add edit and delete boxes and publish changes after the public cache has been warmed', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('persandianServices.cards', 3));
    $content = Setting::defaultPersandianServices();
    $content['cards'][] = [
        'id' => 'layanan-baru', 'category' => 'Layanan Baru', 'subtitle' => 'Subjudul baru', 'iconName' => 'Lock', 'accentColor' => 'blue',
        'items' => [['title' => 'Konsultasi:', 'description' => 'Pendampingan keamanan informasi.']], 'footerRef' => 'Dokumen layanan',
    ];

    $this->put(route('admin.persandian-services.update'), ['content' => $content])
        ->assertRedirect(route('admin.persandian-services.edit'))->assertSessionHasNoErrors();

    $this->assertDatabaseCount('settings', 1);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('persandianServices.cards', 4)
        ->where('persandianServices.cards.3.id', 'layanan-baru')->where('persandianServices.cards.3.items.0.description', 'Pendampingan keamanan informasi.'));
    $content['title'] = 'Tugas dan Layanan Baru';
    $content['badge'] = 'Informasi Bidang';
    $content['description'] = 'Deskripsi yang diperbarui.';
    $content['cards'][0]['category'] = 'Fungsi Baru';
    $content['cards'][0]['iconName'] = 'Zap';
    $content['cards'][0]['accentColor'] = 'amber';
    $content['cards'][0]['items'] = [['description' => 'Butir yang diperbarui.']];
    $content['cards'] = array_values(array_filter($content['cards'], fn (array $card): bool => $card['id'] !== 'tugas-pokok'));

    $this->put(route('admin.persandian-services.update'), ['content' => $content])->assertSessionHasNoErrors();

    $saved = json_decode(Setting::where('key', Setting::PersandianServicesKey)->sole()->value, true);
    expect($saved['title'])->toBe('Tugas dan Layanan Baru');
    expect(array_column($saved['cards'], 'id'))->toBe(['fungsi-utama', 'layanan-digital', 'layanan-baru']);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('persandianServices', $saved)
        ->where('persandianServices.cards.0.iconName', 'Zap')->where('persandianServices.cards.0.accentColor', 'amber')
        ->where('persandianServices.cards.0.items.0.description', 'Butir yang diperbarui.'));
    $this->get(route('admin.persandian-services.edit'))->assertInertia(fn (Assert $page) => $page->where('content', $saved));
});

test('deleting every box keeps the saved list empty instead of restoring default boxes', function () {
    $content = Setting::defaultPersandianServices();
    $content['cards'] = [];

    $this->actingAs(User::factory()->create())->put(route('admin.persandian-services.update'), ['content' => $content])->assertSessionHasNoErrors();

    expect(json_decode(Setting::where('key', Setting::PersandianServicesKey)->sole()->value, true)['cards'])->toBe([]);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('persandianServices.cards', 0));
    $this->get(route('admin.persandian-services.edit'))->assertInertia(fn (Assert $page) => $page->has('content.cards', 0));
});

test('invalid service content does not overwrite saved boxes', function (string $path, mixed $value, string $error) {
    $saved = Setting::defaultPersandianServices();
    Setting::create(['key' => Setting::PersandianServicesKey, 'value' => json_encode($saved)]);
    $content = $saved;
    data_set($content, $path, $value);

    $this->actingAs(User::factory()->create())->put(route('admin.persandian-services.update'), ['content' => $content])
        ->assertSessionHasErrors($error);

    expect(Setting::persandianServices())->toBe($saved);
})->with([
    'blank section title' => ['title', '', 'content.title'],
    'long section description' => ['description', str_repeat('a', 2001), 'content.description'],
    'blank box title' => ['cards.0.category', '', 'content.cards.0.category'],
    'long box title' => ['cards.0.category', str_repeat('a', 256), 'content.cards.0.category'],
    'unknown icon' => ['cards.0.iconName', 'unsafe', 'content.cards.0.iconName'],
    'unknown color' => ['cards.0.accentColor', 'red', 'content.cards.0.accentColor'],
    'duplicate ids' => ['cards.1.id', 'fungsi-utama', 'content.cards.1.id'],
    'invalid id' => ['cards.0.id', '<script>', 'content.cards.0.id'],
    'empty items' => ['cards.0.items', [], 'content.cards.0.items'],
    'blank item' => ['cards.0.items.0.description', '', 'content.cards.0.items.0.description'],
    'long item' => ['cards.0.items.0.description', str_repeat('a', 2001), 'content.cards.0.items.0.description'],
    'too many items' => ['cards.0.items', array_fill(0, 31, ['description' => 'Item']), 'content.cards.0.items'],
    'too many boxes' => ['cards', array_fill(0, 13, Setting::defaultPersandianServices()['cards'][0]), 'content.cards'],
    'unexpected field' => ['cards.0.html', '<script>alert(1)</script>', 'content.cards.0'],
]);

test('the available service icons and accent colors can be saved and published', function (string $icon, string $color) {
    $content = Setting::defaultPersandianServices();
    $content['cards'][0]['iconName'] = $icon;
    $content['cards'][0]['accentColor'] = $color;

    $this->actingAs(User::factory()->create())->put(route('admin.persandian-services.update'), ['content' => $content])->assertSessionHasNoErrors();

    $saved = json_decode(Setting::where('key', Setting::PersandianServicesKey)->sole()->value, true);
    expect($saved['cards'][0]['iconName'])->toBe($icon);
    expect($saved['cards'][0]['accentColor'])->toBe($color);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('persandianServices.cards.0.iconName', $icon)->where('persandianServices.cards.0.accentColor', $color));
})->with([
    ['Shield', 'cyan'], ['Lock', 'blue'], ['Zap', 'amber'], ['FileText', 'emerald'],
    ['Users', 'violet'], ['Globe', 'rose'], ['Server', 'orange'], ['Network', 'slate'],
    ['BookOpen', 'cyan'], ['Settings', 'blue'], ['Bell', 'emerald'], ['Headphones', 'violet'],
]);
