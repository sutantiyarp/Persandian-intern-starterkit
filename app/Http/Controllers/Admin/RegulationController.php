<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveRegulationRequest;
use App\Models\Regulation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RegulationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/regulations/index', [
            'regulations' => fn () => Regulation::cachedOrdered(),
        ]);
    }

    public function store(SaveRegulationRequest $request): RedirectResponse
    {
        $attributes = $request->validated();
        $resolvedMeta = Regulation::resolveFileMeta($attributes['file_url']);

        if ($resolvedMeta !== null) {
            $attributes['file_meta'] = $resolvedMeta;
        } elseif (blank($attributes['file_meta'] ?? null)) {
            $attributes['file_meta'] = 'PDF';
        }

        Regulation::create($attributes);

        return to_route('admin.regulations.index')->with('success', 'Regulasi berhasil ditambahkan.');
    }

    public function update(SaveRegulationRequest $request, Regulation $regulation): RedirectResponse
    {
        $attributes = $request->validated();
        $resolvedMeta = Regulation::resolveFileMeta($attributes['file_url']);

        if ($resolvedMeta !== null) {
            $attributes['file_meta'] = $resolvedMeta;
        } elseif (blank($attributes['file_meta'] ?? null)) {
            $attributes['file_meta'] = 'PDF';
        }

        $regulation->update($attributes);

        return to_route('admin.regulations.index')->with('success', 'Regulasi berhasil diperbarui.');
    }

    public function destroy(Regulation $regulation): RedirectResponse
    {
        $regulation->delete();

        return to_route('admin.regulations.index')->with('success', 'Regulasi berhasil dihapus.');
    }

    /**
     * Automatically read and format the document size for a local or HTTPS PDF link.
     */
    public function documentMeta(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'file_url' => ['required', 'string', 'max:2048'],
        ]);

        $fileMeta = Regulation::resolveFileMeta($validated['file_url']);

        return response()->json([
            'file_meta' => $fileMeta ?? 'PDF',
            'detected' => $fileMeta !== null,
        ]);
    }
}
