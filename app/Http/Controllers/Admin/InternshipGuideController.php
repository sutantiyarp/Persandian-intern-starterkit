<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveInternshipGuideRequest;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class InternshipGuideController extends Controller
{
    public function edit(Request $request): Response
    {
        abort_unless($request->user()->isAdmin(), 403);

        return Inertia::render('admin/internship-guide/edit', [
            'sections' => Setting::internshipGuidelines(),
            'schedule' => Setting::internshipSchedule(),
            'iconOptions' => collect(Setting::InternshipGuideIcons)
                ->map(fn (string $label, string $value): array => ['value' => $value, 'label' => $label])->values(),
        ]);
    }

    public function update(SaveInternshipGuideRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            Setting::updateOrCreate(['key' => Setting::InternshipGuideKey], [
                'value' => json_encode($request->validated('sections'), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
            ]);
            if ($request->has('schedule')) {
                Setting::updateOrCreate(['key' => Setting::InternshipScheduleKey], [
                    'value' => json_encode($request->validated('schedule'), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
                ]);
            }
        });

        return to_route('admin.internship-guide.edit')->with('success', 'Panduan magang berhasil diperbarui.');
    }
}
