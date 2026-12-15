<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetLinkController extends Controller
{
    /**
     * Show the request form for administrator-assisted password changes.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Flag the account for another administrator without revealing whether it exists.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'email' => 'required|email',
        ]);

        User::query()->whereRaw('LOWER(email) = ?', [strtolower(trim($validated['email']))])
            ->whereNull('password_reset_requested_at')->update(['password_reset_requested_at' => now()]);

        return back()->with('status', 'Jika email terdaftar, permintaan penggantian kata sandi telah dikirim ke admin lain.');
    }
}
