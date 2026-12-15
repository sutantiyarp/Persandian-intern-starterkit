<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

test('signed in users can update their own password without providing the old password', function () {
    $user = User::factory()->create(['password_reset_requested_at' => now()]);

    $this->actingAs($user)->from(route('password.edit'))->put(route('password.update'), [
        'password' => 'new-password', 'password_confirmation' => 'new-password',
    ])->assertSessionHasNoErrors()->assertRedirect(route('password.edit'));

    expect(Hash::check('new-password', $user->fresh()->password))->toBeTrue();
    $this->assertDatabaseHas('users', ['id' => $user->id, 'password_reset_requested_at' => null]);
    $this->assertAuthenticatedAs($user);
});

test('profile password changes only affect the signed in user', function () {
    $self = User::factory()->create();
    $other = User::factory()->create();

    $this->actingAs($self)->put(route('password.update'), [
        'user_id' => $other->id, 'email' => $other->email,
        'password' => 'new-password', 'password_confirmation' => 'new-password',
    ])->assertSessionHasNoErrors();

    expect(Hash::check('new-password', $self->fresh()->password))->toBeTrue();
    $this->assertDatabaseHas('users', ['id' => $other->id, 'password' => $other->password]);
});

test('profile password changes require a strong confirmed password and preserve pending requests on failure', function (array $data) {
    $user = User::factory()->create(['password_reset_requested_at' => now()]);

    $this->actingAs($user)->put(route('password.update'), $data)->assertSessionHasErrors('password');

    $this->assertDatabaseHas('users', ['id' => $user->id, 'password' => $user->password]);
    expect($user->fresh()->password_reset_requested_at)->not->toBeNull();
})->with([
    'missing' => [[]],
    'too short' => [['password' => 'short', 'password_confirmation' => 'short']],
    'mismatch' => [['password' => 'new-password', 'password_confirmation' => 'different-password']],
]);

test('guests cannot change profile passwords', function () {
    $this->put(route('password.update'), ['password' => 'new-password', 'password_confirmation' => 'new-password'])
        ->assertRedirect(route('login'));
});
