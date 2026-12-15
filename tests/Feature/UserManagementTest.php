<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;

test('guests cannot list create edit or delete users', function (string $method, string $routeName) {
    $target = User::factory()->create();
    $parameters = in_array($method, ['put', 'delete'], true) ? $target : [];

    $this->{$method}(route($routeName, $parameters), [])->assertRedirect(route('login'));

    $this->assertDatabaseCount('users', 1);
    $this->assertDatabaseHas('users', ['id' => $target->id, 'name' => $target->name]);
})->with([
    'list' => ['get', 'admin.users.index'], 'create' => ['post', 'admin.users.store'],
    'edit' => ['put', 'admin.users.update'], 'delete' => ['delete', 'admin.users.destroy'],
]);

test('only the admin role can manage users', function (string $role, bool $allowed) {
    $user = User::factory()->make(['role' => $role]);

    expect(Gate::forUser($user)->allows('manage-users'))->toBe($allowed);
})->with(['admin' => ['admin', true], 'obsolete role' => ['superadmin', false], 'unknown role' => ['guest', false]]);

test('unrecognized roles receive 403 when managing accounts', function (string $method, string $routeName) {
    $actor = User::factory()->create(['role' => 'guest']);
    $target = User::factory()->create();
    $parameters = in_array($method, ['put', 'delete'], true) ? $target : [];

    $this->actingAs($actor)->{$method}(route($routeName, $parameters), [])->assertForbidden();

    $this->assertDatabaseCount('users', 2);
    $this->assertDatabaseHas('users', ['id' => $target->id, 'name' => $target->name]);
})->with([
    'list' => ['get', 'admin.users.index'], 'create' => ['post', 'admin.users.store'],
    'edit' => ['put', 'admin.users.update'], 'delete' => ['delete', 'admin.users.destroy'],
]);

test('admins see themselves first then other admins alphabetically without sensitive fields', function () {
    $adminZ = User::factory()->create(['name' => 'Z Admin']);
    $adminA = User::factory()->create(['name' => 'A Admin']);
    $self = User::factory()->create(['name' => 'Z Signed In']);

    $this->actingAs($self)->get(route('admin.users.index'))->assertInertia(fn (Assert $page) => $page
        ->component('admin/users/index')->has('users', 3)
        ->where('users.0.id', $self->id)->where('users.1.id', $adminA->id)->where('users.2.id', $adminZ->id)
        ->where('users.0.role', 'admin')->where('auth.user.role', 'admin')
        ->missing('users.0.password')->missing('users.1.password')->missing('users.2.password')
        ->missing('users.0.remember_token')->missing('auth.user.password'));
});

test('every admin can create another admin without a role selection or switching session', function () {
    $self = User::factory()->create();

    $this->actingAs($self)->post(route('admin.users.store'), [
        'name' => 'New Admin', 'email' => 'NEW@example.com',
        'password' => 'password123', 'password_confirmation' => 'password123',
        'email_verified_at' => '2020-01-01', 'remember_token' => 'injected',
    ])->assertRedirect(route('admin.users.index'))->assertSessionHasNoErrors();

    $this->assertDatabaseCount('users', 2);
    $this->assertDatabaseHas('users', [
        'name' => 'New Admin', 'email' => 'new@example.com', 'role' => 'admin',
        'email_verified_at' => null, 'remember_token' => null,
    ]);
    expect(Hash::check('password123', User::where('email', 'new@example.com')->sole()->password))->toBeTrue();
    $this->assertAuthenticatedAs($self);
    $this->post(route('logout'));
    $this->post(route('login'), ['email' => 'new@example.com', 'password' => 'password123'])->assertRedirect(route('dashboard', absolute: false));
    $this->assertAuthenticatedAs(User::where('email', 'new@example.com')->sole());
});

test('admins can edit another account including email and password', function () {
    $self = User::factory()->create();
    $target = User::factory()->create();

    $this->actingAs($self)->put(route('admin.users.update', $target), [
        'name' => 'Updated Name', 'email' => 'UPDATED@example.com',
        'password' => 'new-password', 'password_confirmation' => 'new-password',
        'email_verified_at' => '2020-01-01',
    ])->assertRedirect(route('admin.users.index'))->assertSessionHasNoErrors();

    $this->assertDatabaseHas('users', ['id' => $target->id, 'name' => 'Updated Name', 'email' => 'updated@example.com', 'role' => 'admin', 'email_verified_at' => null]);
    expect(Hash::check('new-password', $target->fresh()->password))->toBeTrue();
    expect(Hash::check('password', $target->fresh()->password))->toBeFalse();
    $this->assertAuthenticatedAs($self);
});

test('admins cannot edit themselves through user management', function (string $method) {
    $self = User::factory()->create();

    $this->actingAs($self)->{$method}(route('admin.users.update', $self), [
        'name' => 'Changed', 'email' => 'changed@example.com',
        'password' => 'new-password', 'password_confirmation' => 'new-password',
    ])->assertForbidden();

    $this->assertDatabaseHas('users', ['id' => $self->id, 'name' => $self->name, 'email' => $self->email, 'password' => $self->password]);
})->with(['put', 'patch']);

test('editing with blank password and unchanged email preserves password and verification', function () {
    $self = User::factory()->create();
    $target = User::factory()->create();

    $this->actingAs($self)->put(route('admin.users.update', $target), [
        'name' => 'New Name', 'email' => $target->email, 'password' => '', 'password_confirmation' => '',
    ])->assertRedirect(route('admin.users.index'))->assertSessionHasNoErrors();

    $this->assertDatabaseHas('users', ['id' => $target->id, 'name' => 'New Name', 'password' => $target->password, 'role' => 'admin']);
    expect($target->fresh()->email_verified_at->equalTo($target->email_verified_at))->toBeTrue();
});

test('user creation requires name email and password without requiring a role', function () {
    $self = User::factory()->create();

    $this->actingAs($self)->post(route('admin.users.store'), [])->assertSessionHasErrors(['name', 'email', 'password'])->assertSessionDoesntHaveErrors('role');

    $this->assertDatabaseCount('users', 1);
});

test('account creation rejects invalid data without saving', function (array $invalid, string $field) {
    $self = User::factory()->create(['email' => 'existing@example.com']);

    $this->actingAs($self)->post(route('admin.users.store'), array_replace([
        'name' => 'New Admin', 'email' => 'new@example.com',
        'password' => 'password123', 'password_confirmation' => 'password123',
    ], $invalid))->assertSessionHasErrors($field);

    $this->assertDatabaseCount('users', 1);
})->with([
    'duplicate email' => [['email' => 'EXISTING@example.com'], 'email'],
    'invalid email' => [['email' => 'not-an-email'], 'email'],
    'email array' => [['email' => ['new@example.com']], 'email'],
    'long name' => [['name' => str_repeat('x', 256)], 'name'],
    'long email' => [['email' => str_repeat('a', 245).'@example.com'], 'email'],
    'obsolete superadmin role' => [['role' => 'superadmin'], 'role'],
    'unknown role' => [['role' => 'owner'], 'role'],
    'short password' => [['password' => 'short', 'password_confirmation' => 'short'], 'password'],
    'long password' => [['password' => str_repeat('a', 73), 'password_confirmation' => str_repeat('a', 73)], 'password'],
    'password mismatch' => [['password_confirmation' => 'different123'], 'password'],
]);

test('account edits reject invalid data without changing the target', function (array $invalid, string $field) {
    $self = User::factory()->create(['email' => 'existing@example.com']);
    $target = User::factory()->create();

    $this->actingAs($self)->put(route('admin.users.update', $target), array_replace([
        'name' => 'Changed', 'email' => $target->email,
    ], $invalid))->assertSessionHasErrors($field);

    $this->assertDatabaseHas('users', ['id' => $target->id, 'name' => $target->name, 'email' => $target->email, 'password' => $target->password, 'role' => 'admin']);
})->with([
    'duplicate email' => [['email' => 'EXISTING@example.com'], 'email'],
    'obsolete superadmin role' => [['role' => 'superadmin'], 'role'],
    'password mismatch' => [['password' => 'new-password', 'password_confirmation' => 'different-password'], 'password'],
]);

test('admins can delete another admin without affecting other users or their own session', function () {
    $self = User::factory()->create();
    $target = User::factory()->create();
    $unrelated = User::factory()->create();

    $this->actingAs($self)->delete(route('admin.users.destroy', $target))->assertRedirect(route('admin.users.index'))->assertSessionHasNoErrors();

    $this->assertModelMissing($target);
    $this->assertModelExists($unrelated);
    $this->assertModelExists($self);
    $this->assertAuthenticatedAs($self);
});

test('an admin cannot delete their own active account', function () {
    $self = User::factory()->create();

    $this->actingAs($self)->delete(route('admin.users.destroy', $self))->assertSessionHasErrors(['user' => 'Anda tidak dapat menghapus akun yang sedang digunakan.']);

    $this->assertModelExists($self);
});

test('editing or deleting missing accounts returns 404', function (string $method, string $routeName) {
    $self = User::factory()->create();

    $this->actingAs($self)->{$method}(route($routeName, 99999), [])->assertNotFound();

    $this->assertDatabaseCount('users', 1);
})->with(['edit' => ['put', 'admin.users.update'], 'delete' => ['delete', 'admin.users.destroy']]);

test('profile updates cannot restore the obsolete superadmin role', function () {
    $self = User::factory()->create();

    $this->actingAs($self)->patch(route('profile.update'), ['name' => 'Updated Name', 'email' => $self->email, 'role' => 'superadmin'])->assertSessionHasNoErrors();

    $this->assertDatabaseHas('users', ['id' => $self->id, 'name' => 'Updated Name', 'role' => 'admin']);
});

test('the migration converts existing accounts to admin without changing credentials and allows additional admins', function () {
    $legacy = User::factory()->create(['name' => 'Brayn']);
    $other = User::factory()->create();
    DB::table('users')->where('id', $legacy->id)->update(['role' => 'superadmin']);
    $migration = require database_path('migrations/2026_11_10_050306_simplify_users_to_admin_role.php');

    $migration->up();

    $this->assertDatabaseHas('users', ['id' => $legacy->id, 'role' => 'admin', 'password' => $legacy->password, 'email' => $legacy->email]);
    $this->assertDatabaseHas('users', ['id' => $other->id, 'role' => 'admin']);
    $this->actingAs($legacy->fresh())->get(route('admin.users.index'))->assertOk();
    $new = User::factory()->create();
    $this->assertDatabaseHas('users', ['id' => $new->id, 'role' => 'admin']);
});
