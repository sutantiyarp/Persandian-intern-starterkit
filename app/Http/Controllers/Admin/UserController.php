<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('admin/users/index', [
            'users' => User::query()
                ->orderByRaw('CASE WHEN id = ? THEN 0 ELSE 1 END', [$request->user()->id])
                ->orderBy('name')->orderBy('id')
                ->get(['id', 'name', 'email', 'role', 'created_at', 'password_reset_requested_at']),
        ]);
    }

    public function store(StoreUserRequest $request): RedirectResponse
    {
        User::create($request->safe()->only(['name', 'email', 'password']));

        return to_route('admin.users.index')
            ->with('success', 'Pengguna berhasil ditambahkan.');
    }

    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        $user->fill($request->safe()->only(['name', 'email']));
        $user->role = 'admin';

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        if ($request->filled('password')) {
            $user->password = $request->validated('password');
            $user->password_reset_requested_at = null;
            $user->remember_token = Str::random(60);
        }

        $user->save();

        return to_route('admin.users.index')->with('success', 'Informasi pengguna berhasil diperbarui.');
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        DB::transaction(function () use ($request, $user): void {
            $lockedUsers = User::query()->whereKey([$request->user()->id, $user->id])
                ->orderBy('id')->lockForUpdate()->get();
            $actor = $lockedUsers->firstWhere('id', $request->user()->id);
            abort_if($actor === null, 403);
            Gate::forUser($actor)->authorize('manage-users');

            if ($user->is($actor)) {
                throw ValidationException::withMessages([
                    'user' => 'Anda tidak dapat menghapus akun yang sedang digunakan.',
                ]);
            }

            $target = $lockedUsers->firstWhere('id', $user->id);
            abort_if($target === null, 404);
            $target->delete();
        });

        return to_route('admin.users.index')->with('success', 'Pengguna berhasil dihapus.');
    }
}
