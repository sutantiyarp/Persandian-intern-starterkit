<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SavePersandianServicesRequest;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PersandianServiceController extends Controller
{
    public function edit(Request $request): Response
    {
        abort_unless($request->user()->isAdmin(), 403);

        return Inertia::render('admin/persandian-services/edit', ['content' => Setting::persandianServices()]);
    }

    public function update(SavePersandianServicesRequest $request): RedirectResponse
    {
        Setting::updateOrCreate(['key' => Setting::PersandianServicesKey], [
            'value' => json_encode($request->validated('content'), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
        ]);

        return to_route('admin.persandian-services.edit')->with('success', 'Tugas, fungsi, dan layanan berhasil diperbarui.');
    }
}
