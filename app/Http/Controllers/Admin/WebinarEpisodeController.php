<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\WebinarEpisode;
use App\Services\SupabaseStorageService;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;

class WebinarEpisodeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $episodes = WebinarEpisode::orderBy('order', 'asc')
            ->orderBy('id', 'desc')
            ->get();

        return Inertia::render('admin/webinars/index', [
            'episodes' => $episodes,
            'taxonomyTopics' => Setting::webinarTopics(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, SupabaseStorageService $supabaseStorage): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'date' => ['required', 'string', 'max:100'],
            'theme' => ['required', 'string'],
            'speaker' => ['required', 'string', 'max:255'],
            'mc' => ['nullable', 'string', 'max:255'],
            'moderator' => ['nullable', 'string', 'max:255'],
            'core_note' => ['required', 'string'],
            'thumbnail_url' => ['nullable', 'string'],
            'poster_file' => ['nullable', 'image', 'max:5120'], // Max 5MB
            'recording_url' => ['nullable', 'string'],
            'materials_url' => ['nullable', 'string'],
            'topics' => ['nullable', 'array'],
        ]);

        $editionRoman = $this->nextEditionRoman();
        $slug = Str::slug('edisi-'.$editionRoman.'-'.$validated['title']);
        $count = 1;
        while (WebinarEpisode::where('slug', $slug)->exists()) {
            $slug = Str::slug('edisi-'.$editionRoman.'-'.$validated['title']).'-'.$count++;
        }

        $thumbnailUrl = $validated['thumbnail_url'] ?? '/images/webinar/poster-beruang-siber.png';
        if ($request->hasFile('poster_file')) {
            try {
                $thumbnailUrl = $supabaseStorage->uploadImage($request->file('poster_file'), 'webinars');
            } catch (ConnectionException|RequestException|RuntimeException) {
                return back()->withErrors(['poster_file' => 'Poster gagal diunggah ke Supabase Storage. Periksa koneksi lalu coba lagi.']);
            }
        }

        WebinarEpisode::create([
            'slug' => $slug,
            'edition_roman' => $editionRoman,
            'title' => $validated['title'],
            'date' => $validated['date'],
            'theme' => $validated['theme'],
            'speaker' => $validated['speaker'],
            'mc' => $validated['mc'] ?? null,
            'moderator' => $validated['moderator'] ?? null,
            'core_note' => $validated['core_note'],
            'thumbnail_url' => $thumbnailUrl,
            'recording_url' => $validated['recording_url'] ?? null,
            'materials_url' => $validated['materials_url'] ?? null,
            'topics' => $validated['topics'] ?? [],
            'order' => WebinarEpisode::max('order') + 1,
        ]);

        return redirect()->back()->with('success', 'Materi webinar berhasil ditambahkan!');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, WebinarEpisode $webinar, SupabaseStorageService $supabaseStorage): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'date' => ['required', 'string', 'max:100'],
            'theme' => ['required', 'string'],
            'speaker' => ['required', 'string', 'max:255'],
            'mc' => ['nullable', 'string', 'max:255'],
            'moderator' => ['nullable', 'string', 'max:255'],
            'core_note' => ['required', 'string'],
            'thumbnail_url' => ['nullable', 'string'],
            'poster_file' => ['nullable', 'image', 'max:5120'],
            'recording_url' => ['nullable', 'string'],
            'materials_url' => ['nullable', 'string'],
            'topics' => ['nullable', 'array'],
        ]);

        $thumbnailUrl = $validated['thumbnail_url'] ?? $webinar->thumbnail_url;
        if ($request->hasFile('poster_file')) {
            try {
                $thumbnailUrl = $supabaseStorage->uploadImage($request->file('poster_file'), 'webinars');
            } catch (ConnectionException|RequestException|RuntimeException) {
                return back()->withErrors(['poster_file' => 'Poster gagal diunggah ke Supabase Storage. Periksa koneksi lalu coba lagi.']);
            }
        }

        $webinar->update([
            'title' => $validated['title'],
            'date' => $validated['date'],
            'theme' => $validated['theme'],
            'speaker' => $validated['speaker'],
            'mc' => $validated['mc'] ?? null,
            'moderator' => $validated['moderator'] ?? null,
            'core_note' => $validated['core_note'],
            'thumbnail_url' => $thumbnailUrl,
            'recording_url' => $validated['recording_url'] ?? null,
            'materials_url' => $validated['materials_url'] ?? null,
            'topics' => $validated['topics'] ?? [],
        ]);

        return redirect()->back()->with('success', 'Materi webinar berhasil diperbarui!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(WebinarEpisode $webinar): RedirectResponse
    {
        $webinar->delete();

        return redirect()->back()->with('success', 'Materi webinar berhasil dihapus!');
    }

    /**
     * Generate the next sequential webinar edition as a Roman numeral.
     */
    private function nextEditionRoman(): string
    {
        return $this->toRomanNumeral(WebinarEpisode::query()->count() + 1);
    }

    /**
     * Convert a positive integer to its Roman-numeral representation.
     */
    private function toRomanNumeral(int $number): string
    {
        $numerals = [
            1000 => 'M',
            900 => 'CM',
            500 => 'D',
            400 => 'CD',
            100 => 'C',
            90 => 'XC',
            50 => 'L',
            40 => 'XL',
            10 => 'X',
            9 => 'IX',
            5 => 'V',
            4 => 'IV',
            1 => 'I',
        ];
        $romanNumeral = '';

        foreach ($numerals as $value => $symbol) {
            while ($number >= $value) {
                $romanNumeral .= $symbol;
                $number -= $value;
            }
        }

        return $romanNumeral;
    }
}
