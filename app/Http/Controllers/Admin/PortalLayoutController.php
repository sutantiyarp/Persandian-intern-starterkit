<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SavePortalLayoutRequest;
use App\Models\Setting;
use App\Services\SupabaseStorageService;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;

class PortalLayoutController extends Controller
{
    public function edit(Request $request): Response
    {
        abort_unless($request->user()->isAdmin(), 403);

        return Inertia::render('admin/portal-layout/edit', ['content' => Setting::portalLayout()]);
    }

    public function update(SavePortalLayoutRequest $request, SupabaseStorageService $storage): RedirectResponse
    {
        $content = $request->validated('content');

        if ($request->hasFile('logo_file')) {
            try {
                $content['logo_url'] = $storage->uploadImage($request->file('logo_file'), 'logos');
                $content['use_logo'] = true;
            } catch (ConnectionException|RequestException|RuntimeException) {
                return back()->withErrors(['logo_file' => 'Logo gagal diunggah ke Supabase Storage. Periksa koneksi lalu coba lagi.']);
            }
        }

        Setting::updateOrCreate(['key' => Setting::PortalLayoutKey], [
            'value' => json_encode($content, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
        ]);

        return to_route('admin.portal-layout.edit')->with('success', 'Header dan footer berhasil diperbarui.');
    }
}
