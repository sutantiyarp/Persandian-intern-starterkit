<?php

use App\Models\Setting;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests cannot edit or save the internship guide', function (string $method, string $name) {
    $this->{$method}(route($name), [])->assertRedirect(route('login'));

    $this->assertDatabaseMissing('settings', ['key' => Setting::InternshipGuideKey]);
})->with(['edit' => ['get', 'admin.internship-guide.edit'], 'save' => ['put', 'admin.internship-guide.update']]);

test('non admin accounts cannot edit or save the internship guide', function (string $method, string $name) {
    $user = User::factory()->create(['role' => 'guest']);

    $this->actingAs($user)->{$method}(route($name), [])->assertForbidden();

    $this->assertDatabaseMissing('settings', ['key' => Setting::InternshipGuideKey]);
})->with(['edit' => ['get', 'admin.internship-guide.edit'], 'save' => ['put', 'admin.internship-guide.update']]);

test('admins see the original guide and available icon choices before any edits', function () {
    $this->actingAs(User::factory()->create())->get(route('admin.internship-guide.edit'))
        ->assertInertia(fn (Assert $page) => $page->component('admin/internship-guide/edit')
            ->has('sections', 2)->where('sections.0.title', 'Ketentuan')->where('sections.0.icon', 'clipboard-list')
            ->has('sections.0.items', 2)->where('sections.1.title', 'Panduan Pembuatan Dokumen Selama Magang')
            ->where('sections.1.icon', 'none')->has('sections.1.items', 5)
            ->where('sections.1.items.4.link_url', '/documents/file-acuan.docx')->has('iconOptions', 12));

    $this->assertDatabaseMissing('settings', ['key' => Setting::InternshipGuideKey]);
});

test('saving titles icons items and download links immediately updates public guide content after warming the cache', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('internshipGuidelines.0.title', 'Ketentuan'));
    $sections = Setting::defaultInternshipGuidelines();
    $sections[0]['title'] = 'Etika Magang';
    $sections[0]['icon'] = 'shield-check';
    $sections[0]['items'] = [['text' => 'Ketentuan yang baru.']];
    $sections[1]['title'] = 'Pedoman Dokumen';
    $sections[1]['icon'] = 'file-text';
    $sections[1]['items'] = [['text' => 'Gunakan dokumen berikut', 'link_label' => 'Unduh panduan', 'link_url' => 'https://example.test/panduan.pdf']];

    $this->put(route('admin.internship-guide.update'), ['sections' => $sections])
        ->assertRedirect(route('admin.internship-guide.edit'))->assertSessionHasNoErrors();

    $this->assertDatabaseCount('settings', 1);
    expect(json_decode(Setting::where('key', Setting::InternshipGuideKey)->sole()->value, true))->toBe($sections);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('internshipGuidelines', $sections));
    $this->get(route('admin.internship-guide.edit'))->assertInertia(fn (Assert $page) => $page->where('sections', $sections));
});

test('every offered icon including no icon can be saved', function (string $icon) {
    $sections = Setting::defaultInternshipGuidelines();
    $sections[0]['icon'] = $icon;

    $this->actingAs(User::factory()->create())->put(route('admin.internship-guide.update'), ['sections' => $sections])
        ->assertSessionHasNoErrors();

    expect(Setting::internshipGuidelines()[0]['icon'])->toBe($icon);
})->with(array_keys(Setting::InternshipGuideIcons));

test('invalid guide input is rejected without overwriting saved settings', function (string $path, mixed $value, string $error) {
    $saved = Setting::defaultInternshipGuidelines();
    Setting::create(['key' => Setting::InternshipGuideKey, 'value' => json_encode($saved)]);
    $sections = $saved;
    if ($path === '') {
        $sections = $value;
    } else {
        data_set($sections, $path, $value);
    }

    $this->actingAs(User::factory()->create())->put(route('admin.internship-guide.update'), ['sections' => $sections])
        ->assertSessionHasErrors($error);

    expect(Setting::internshipGuidelines())->toBe($saved);
})->with([
    'missing title' => ['0.title', '', 'sections.0.title'],
    'long title' => ['0.title', str_repeat('a', 256), 'sections.0.title'],
    'unknown icon' => ['0.icon', 'unsafe-icon', 'sections.0.icon'],
    'unknown layout' => ['0.layout', 'html', 'sections.0.layout'],
    'long box title' => ['0.items.0.title', str_repeat('a', 256), 'sections.0.items.0.title'],
    'too many sections' => ['', array_fill(0, 13, Setting::defaultInternshipGuidelines()[0]), 'sections'],
    'duplicate section ids' => ['1.id', 'rules', 'sections.1.id'],
    'unknown section id' => ['1.id', 'other', 'sections.1.id'],
    'empty items' => ['0.items', [], 'sections.0.items'],
    'blank item' => ['0.items.0.text', '', 'sections.0.items.0.text'],
    'long item' => ['0.items.0.text', str_repeat('a', 2001), 'sections.0.items.0.text'],
    'too many items' => ['0.items', array_fill(0, 31, ['text' => 'A rule']), 'sections.0.items'],
    'javascript link' => ['1.items.4.link_url', 'javascript:alert(1)', 'sections.1.items.4.link_url'],
    'insecure link' => ['1.items.4.link_url', 'http://example.test/file.pdf', 'sections.1.items.4.link_url'],
    'path traversal' => ['1.items.4.link_url', '/documents/../../.env', 'sections.1.items.4.link_url'],
    'unexpected URL array' => ['1.items.4.link_url', ['https://example.test/file.pdf'], 'sections.1.items.4.link_url'],
    'link missing label' => ['1.items.4.link_label', '', 'sections.1.items.4.link_label'],
    'link missing URL' => ['1.items.4.link_url', '', 'sections.1.items.4.link_url'],
    'unexpected item attribute' => ['0.items.0.html', '<script>alert(1)</script>', 'sections.0.items.0'],
]);

test('saving schedule titles icons and days updates the public guide and preserves its sections', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('internshipSchedule.title', 'Jadwal Masuk & Ketentuan'));
    $schedule = Setting::defaultInternshipSchedule();
    $schedule['title'] = 'Panduan Peserta Magang';
    $schedule['eyebrow'] = 'INFORMASI MAGANG';
    $schedule['schedule_title'] = 'Jam Kerja';
    $schedule['icon'] = 'book-open';
    $schedule['today_label'] = 'Sekarang';
    $schedule['days'] = [['day' => 'Senin Baru', 'dayIndex' => 1, 'time' => '08:00 - 16:30', 'isWfh' => true]];
    $sections = Setting::defaultInternshipGuidelines();

    $this->put(route('admin.internship-guide.update'), ['sections' => $sections, 'schedule' => $schedule])
        ->assertRedirect(route('admin.internship-guide.edit'))->assertSessionHasNoErrors();

    expect(json_decode(Setting::where('key', Setting::InternshipScheduleKey)->sole()->value, true))->toBe($schedule);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('internshipSchedule', $schedule)->where('internshipGuidelines', $sections));
    $this->get(route('admin.internship-guide.edit'))->assertInertia(fn (Assert $page) => $page->where('schedule', $schedule));
});

test('invalid schedules do not save any guide changes', function (string $path, mixed $value, string $error) {
    $saved = Setting::defaultInternshipSchedule();
    Setting::create(['key' => Setting::InternshipScheduleKey, 'value' => json_encode($saved)]);
    $schedule = $saved;
    data_set($schedule, $path, $value);

    $this->actingAs(User::factory()->create())->put(route('admin.internship-guide.update'), ['sections' => Setting::defaultInternshipGuidelines(), 'schedule' => $schedule])
        ->assertSessionHasErrors($error);

    expect(Setting::internshipSchedule())->toBe($saved);
    $this->assertDatabaseMissing('settings', ['key' => Setting::InternshipGuideKey]);
})->with([
    'blank title' => ['title', '', 'schedule.title'],
    'unknown icon' => ['icon', 'unknown', 'schedule.icon'],
    'empty schedule' => ['days', [], 'schedule.days'],
    'duplicate calendar day' => ['days.1.dayIndex', 1, 'schedule.days.1.dayIndex'],
    'invalid calendar day' => ['days.0.dayIndex', 7, 'schedule.days.0.dayIndex'],
    'blank time' => ['days.0.time', '', 'schedule.days.0.time'],
    'invalid WFH flag' => ['days.0.isWfh', 'yes', 'schedule.days.0.isWfh'],
    'unexpected day attribute' => ['days.0.html', '<b>unsafe</b>', 'schedule.days.0'],
]);

test('admins can add boxes and text sections change their layout and remove sections without losing existing content', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('internshipGuidelines', 2));
    $sections = Setting::defaultInternshipGuidelines();
    $sections[] = ['id' => 'section-contacts', 'title' => 'Kontak Peserta', 'icon' => 'users', 'layout' => 'boxes', 'items' => [
        ['title' => 'Pembimbing', 'text' => 'Hubungi pembimbing untuk konsultasi.'],
        ['title' => 'Panduan', 'text' => 'Baca informasi berikut', 'link_label' => 'Buka panduan', 'link_url' => 'https://example.test/panduan'],
    ]];
    $sections[] = ['id' => 'section-notes', 'title' => 'Catatan Magang', 'icon' => 'none', 'layout' => 'text', 'items' => [['text' => 'Catat kegiatan harian.']]];

    $this->put(route('admin.internship-guide.update'), ['sections' => $sections])->assertSessionHasNoErrors();

    expect(json_decode(Setting::where('key', Setting::InternshipGuideKey)->sole()->value, true))->toBe($sections);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('internshipGuidelines', $sections));
    $this->get(route('admin.internship-guide.edit'))->assertInertia(fn (Assert $page) => $page->where('sections', $sections));
    $sections[2]['layout'] = 'text';
    $sections[3]['layout'] = 'boxes';
    array_splice($sections, 0, 1);

    $this->put(route('admin.internship-guide.update'), ['sections' => $sections])->assertSessionHasNoErrors();

    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('internshipGuidelines', 3)
        ->where('internshipGuidelines.0.id', 'documents')->where('internshipGuidelines.1.layout', 'text')
        ->where('internshipGuidelines.1.items.0.title', 'Pembimbing')->where('internshipGuidelines.1.items.1.link_url', 'https://example.test/panduan')
        ->where('internshipGuidelines.2.layout', 'boxes'));
});

test('admins can remove all additional guide sections while keeping the schedule', function () {
    Setting::create(['key' => Setting::InternshipGuideKey, 'value' => json_encode(Setting::defaultInternshipGuidelines())]);

    $this->actingAs(User::factory()->create())->put(route('admin.internship-guide.update'), ['sections' => []])->assertSessionHasNoErrors();

    $this->assertDatabaseHas('settings', ['key' => Setting::InternshipGuideKey, 'value' => '[]']);
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('internshipGuidelines', 0)->has('internshipSchedule.days', 5));
    $this->get(route('admin.internship-guide.edit'))->assertInertia(fn (Assert $page) => $page->has('sections', 0));
});
