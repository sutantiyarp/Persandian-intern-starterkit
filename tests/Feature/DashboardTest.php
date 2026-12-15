<?php

use App\Models\Setting;
use App\Models\User;

test('guests are redirected to the login page', function () {
    $this->get('/admin/dashboard')->assertRedirect('/login');
});

test('authenticated users can visit the dashboard', function () {
    $this->actingAs($user = User::factory()->create());

    $this->get('/admin/dashboard')->assertOk();
});

test('authenticated users can update the webinar edition count on the dashboard', function () {
    $this->actingAs(User::factory()->create());

    $this->patch(route('admin.webinar-editions.update'), [
        'webinar_edition_count' => 18,
    ])->assertRedirect();

    expect(Setting::webinarEditionCount())->toBe(18);
});
