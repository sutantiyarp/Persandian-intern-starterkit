<?php

use App\Models\User;
use Illuminate\Support\Facades\Notification;
use Inertia\Testing\AssertableInertia as Assert;

test('guests can open the administrator assisted password request form', function () {
    $this->get(route('password.request'))->assertInertia(fn (Assert $page) => $page->component('auth/forgot-password'));
});

test('forgot password flags the matching account without changing credentials or sending mail', function () {
    Notification::fake();
    $user = User::factory()->create();
    $other = User::factory()->create();

    $this->from(route('password.request'))->post(route('password.email'), ['email' => strtoupper($user->email)])
        ->assertRedirect(route('password.request'))->assertSessionHasNoErrors()
        ->assertSessionHas('status', 'Jika email terdaftar, permintaan penggantian kata sandi telah dikirim ke admin lain.');

    expect($user->fresh()->password_reset_requested_at)->not->toBeNull();
    $this->assertDatabaseHas('users', ['id' => $user->id, 'password' => $user->password]);
    $this->assertDatabaseHas('users', ['id' => $other->id, 'password_reset_requested_at' => null]);
    $this->assertDatabaseCount('password_reset_tokens', 0);
    Notification::assertNothingSent();
    $this->assertGuest();
});

test('unknown email requests receive the same generic response without creating records', function () {
    Notification::fake();

    $this->post(route('password.email'), ['email' => 'unknown@example.com'])->assertSessionHasNoErrors()
        ->assertSessionHas('status', 'Jika email terdaftar, permintaan penggantian kata sandi telah dikirim ke admin lain.');

    $this->assertDatabaseCount('users', 0);
    Notification::assertNothingSent();
});

test('invalid email requests are rejected without flagging any account', function () {
    $user = User::factory()->create();

    $this->post(route('password.email'), ['email' => 'not-an-email'])->assertSessionHasErrors('email');

    $this->assertDatabaseHas('users', ['id' => $user->id, 'password_reset_requested_at' => null]);
});

test('repeated requests preserve the original pending request timestamp', function () {
    $user = User::factory()->create();
    $this->post(route('password.email'), ['email' => $user->email])->assertSessionHasNoErrors();
    $original = $user->fresh()->password_reset_requested_at;
    $this->travel(2)->minutes();

    $this->post(route('password.email'), ['email' => $user->email])->assertSessionHasNoErrors();

    expect($user->fresh()->password_reset_requested_at->equalTo($original))->toBeTrue();
});

test('forgot password requests are rate limited', function () {
    $user = User::factory()->create();
    for ($attempt = 0; $attempt < 5; $attempt++) {
        $this->post(route('password.email'), ['email' => $user->email])->assertSessionHasNoErrors();
    }

    $this->post(route('password.email'), ['email' => $user->email])->assertTooManyRequests();

    $this->assertDatabaseHas('users', ['id' => $user->id, 'password' => $user->password]);
});

test('legacy email reset endpoints are no longer available', function (string $method, string $url) {
    $this->{$method}($url, [])->assertNotFound();
})->with([
    'email token screen' => ['get', '/reset-password/old-token'],
    'email token reset' => ['post', '/reset-password'],
    'settings reset link' => ['post', '/settings/password/reset-link'],
]);

test('an administrator sees pending requests and clears them only after changing the password', function () {
    $requester = User::factory()->create(['name' => 'Requester']);
    $helper = User::factory()->create(['name' => 'Helper']);
    $this->post(route('password.email'), ['email' => $requester->email])->assertSessionHasNoErrors();

    $this->actingAs($helper)->get(route('admin.users.index'))->assertInertia(fn (Assert $page) => $page
        ->where('users.0.id', $helper->id)->where('users.1.id', $requester->id)
        ->where('users.1.password_reset_requested_at', fn ($value) => is_string($value)));
    $this->put(route('admin.users.update', $requester), ['name' => 'Changed Name', 'email' => $requester->email])
        ->assertSessionHasNoErrors();
    expect($requester->fresh()->password_reset_requested_at)->not->toBeNull();
    $this->put(route('admin.users.update', $requester), [
        'name' => 'Changed Name', 'email' => $requester->email,
        'password' => 'new-password', 'password_confirmation' => 'wrong-password',
    ])->assertSessionHasErrors('password');
    expect($requester->fresh()->password_reset_requested_at)->not->toBeNull();
    $this->put(route('admin.users.update', $requester), [
        'name' => 'Changed Name', 'email' => $requester->email,
        'password' => 'new-password', 'password_confirmation' => 'new-password',
        'password_reset_requested_at' => '2020-01-01',
    ])->assertSessionHasNoErrors()->assertRedirect(route('admin.users.index'));
    $this->get(route('admin.users.index'))->assertInertia(fn (Assert $page) => $page->where('users.1.password_reset_requested_at', null));
    $this->post(route('logout'));
    $this->post(route('login'), ['email' => $requester->email, 'password' => 'new-password'])->assertRedirect(route('dashboard', absolute: false));
    $this->assertAuthenticatedAs($requester);
});
