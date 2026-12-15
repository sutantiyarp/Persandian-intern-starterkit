<?php

use App\Http\Controllers\Admin\AchievementController;
use App\Http\Controllers\Admin\InternshipGuideController;
use App\Http\Controllers\Admin\PersandianServiceController;
use App\Http\Controllers\Admin\PortalLayoutController;
use App\Http\Controllers\Admin\RegulationController;
use App\Http\Controllers\Admin\SupabaseUploadController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\WebinarEpisodeController;
use App\Http\Controllers\Admin\WebinarTopicController;
use App\Models\Achievement;
use App\Models\Regulation;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'webinarEditionCount' => fn (): int => Setting::webinarEditionCount(),
        'achievements' => fn () => Achievement::cachedOrdered(),
        'regulations' => fn () => Regulation::cachedOrdered(),
        'internshipGuidelines' => fn (): array => Setting::internshipGuidelines(),
        'internshipSchedule' => fn (): array => Setting::internshipSchedule(),
        'portalLayout' => fn (): array => Setting::portalLayout(),
        'persandianServices' => fn (): array => Setting::persandianServices(),
    ]);
})->name('home');

Route::middleware(['auth'])->prefix('admin')->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard', [
            'webinarEditionCount' => fn (): int => Setting::webinarEditionCount(),
            'totalAchievements' => fn (): int => Achievement::cachedOrdered()->count(),
            'latestAchievements' => fn () => Achievement::cachedOrdered()->take(3)->values(),
        ]);
    })->name('dashboard');

    Route::name('admin.')->group(function () {
        Route::get('persandian-services', [PersandianServiceController::class, 'edit'])->name('persandian-services.edit');
        Route::put('persandian-services', [PersandianServiceController::class, 'update'])->name('persandian-services.update');
        Route::get('portal-layout', [PortalLayoutController::class, 'edit'])->name('portal-layout.edit');
        Route::put('portal-layout', [PortalLayoutController::class, 'update'])->name('portal-layout.update');
        Route::get('internship-guide', [InternshipGuideController::class, 'edit'])->name('internship-guide.edit');
        Route::put('internship-guide', [InternshipGuideController::class, 'update'])->name('internship-guide.update');
        Route::resource('users', UserController::class)->only(['index', 'store', 'update', 'destroy'])
            ->middleware('can:manage-users');

        Route::patch('dashboard/webinar-editions', function (Request $request) {
            $validated = $request->validate([
                'webinar_edition_count' => ['required', 'integer', 'min:0', 'max:9999'],
            ]);

            Setting::setWebinarEditionCount((int) $validated['webinar_edition_count']);

            return back()->with('success', 'Jumlah edisi Bedah Ruang Siber berhasil diperbarui.');
        })->name('webinar-editions.update');

        Route::post('storage/signed-upload', [SupabaseUploadController::class, 'store'])->name('storage.signed-upload');
        Route::post('webinar-topics', [WebinarTopicController::class, 'store'])->name('webinar-topics.store');
        Route::post('achievements/instagram-preview', [AchievementController::class, 'fetchInstagram'])->name('achievements.instagram-preview');
        Route::post('regulations/document-meta', [RegulationController::class, 'documentMeta'])->name('regulations.document-meta');
        Route::resource('webinars', WebinarEpisodeController::class)->except(['create', 'show', 'edit']);
        Route::resource('achievements', AchievementController::class)->except(['create', 'show', 'edit']);
        Route::resource('regulations', RegulationController::class)->except(['create', 'show', 'edit']);
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
