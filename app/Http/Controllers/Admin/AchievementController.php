<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveAchievementRequest;
use App\Models\Achievement;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Inertia\Response;
use JsonException;

class AchievementController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/achievements/index', [
            'achievements' => fn () => Achievement::cachedOrdered(),
        ]);
    }

    public function store(SaveAchievementRequest $request): RedirectResponse
    {
        Achievement::create($request->safe()->only(['image_url', 'image_urls', 'description', 'posted_at']));

        return to_route('admin.achievements.index')->with('success', 'Postingan berhasil ditambahkan.');
    }

    public function update(SaveAchievementRequest $request, Achievement $achievement): RedirectResponse
    {
        $achievement->update($request->safe()->only(['image_url', 'image_urls', 'description', 'posted_at']));

        return to_route('admin.achievements.index')->with('success', 'Postingan berhasil diperbarui.');
    }

    public function destroy(Achievement $achievement): RedirectResponse
    {
        $achievement->delete();

        return to_route('admin.achievements.index')->with('success', 'Postingan berhasil dihapus.');
    }

    /**
     * Extract post images, caption description, and posting date from an Instagram post link.
     */
    public function fetchInstagram(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'post_url' => ['required', 'string', 'url:https'],
        ]);

        if (! preg_match('~instagram\.com/(?:[^/]+/)?(?:p|reel)/([A-Za-z0-9_-]+)~', $validated['post_url'], $codeMatch)) {
            return response()->json([
                'message' => 'Tautan harus berupa link postingan Instagram yang valid (contoh: https://www.instagram.com/p/...).',
            ], 422);
        }

        $shortcode = $codeMatch[1];
        $crawlerAgent = 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)';

        $postResponse = Http::withHeaders(['User-Agent' => $crawlerAgent])
            ->timeout(15)
            ->get("https://www.instagram.com/p/{$shortcode}/");

        $embedResponse = Http::withHeaders(['User-Agent' => $crawlerAgent])
            ->timeout(15)
            ->get("https://www.instagram.com/p/{$shortcode}/embed/captioned/");

        $postHtml = $postResponse->successful() ? $postResponse->body() : '';
        $embedHtml = $embedResponse->successful() ? $embedResponse->body() : '';

        // 1. Extract first-slide uncropped full image URL from embed or fallback to og:image
        $imageUrl = null;
        $normalizedEmbed = str_replace(['\/', '\u0026', '&amp;'], ['/', '&', '&'], $embedHtml);
        if (preg_match_all('~https?://[^"\'\s<>\\\\]+(?:fbcdn\.net|cdninstagram\.com)[^"\'\s<>\\\\]+~', $normalizedEmbed, $urlMatches)) {
            foreach ($urlMatches[0] as $rawUrl) {
                $decodedUrl = html_entity_decode($rawUrl, ENT_QUOTES | ENT_HTML5, 'UTF-8');
                if (str_contains($decodedUrl, 'stp=dst-jpg_e35_tt6')) {
                    $imageUrl = $decodedUrl;
                    break;
                }
            }
        }

        if (! $imageUrl && preg_match('~<meta[^>]+property="og:image"[^>]+content="([^"]+)"~i', $postHtml, $ogImgMatch)) {
            $imageUrl = html_entity_decode($ogImgMatch[1], ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }

        $imageUrls = [];
        $context = $this->instagramEmbedContext($embedHtml);
        $slides = $context['gql_data']['shortcode_media']['edge_sidecar_to_children']['edges'] ?? [];
        foreach ($slides as $slide) {
            $slideUrl = $slide['node']['display_url'] ?? null;
            if (is_string($slideUrl) && filter_var($slideUrl, FILTER_VALIDATE_URL) && str_starts_with($slideUrl, 'https://')) {
                $imageUrls[] = $slideUrl;
            }
        }
        $imageUrls = array_values(array_unique($imageUrls));
        $isCarousel = preg_match('~"isSidecar"\s*:\s*true~', $embedHtml) === 1 || count($slides) > 1;
        if ($isCarousel && (count($imageUrls) < 2 || count($imageUrls) !== count($slides))) {
            return response()->json([
                'message' => 'Postingan ini memiliki beberapa slide, tetapi seluruh fotonya belum berhasil diambil. Silakan coba Ambil Data IG kembali.',
            ], 422);
        }
        if ($imageUrls !== []) {
            $imageUrl = $imageUrls[0];
        } elseif ($imageUrl) {
            $imageUrls = [$imageUrl];
        }

        // 2. Extract posted_at date and caption from og:description / description meta
        $postedAt = now()->format('Y-m-d');
        $description = '';

        if (preg_match('~<meta[^>]+(?:property="og:description"|name="description")[^>]+content="([^"]+)"~i', $postHtml, $descMatch)) {
            $rawDesc = html_entity_decode($descMatch[1], ENT_QUOTES | ENT_HTML5, 'UTF-8');

            if (preg_match('~\bon\s+([A-Za-z]+\s+\d{1,2},\s+\d{4}):\s*"(.*)"\.?\s*$~s', $rawDesc, $parsedMatch)) {
                try {
                    $postedAt = Carbon::parse($parsedMatch[1])->format('Y-m-d');
                } catch (\Throwable) {
                    // Keep default date if parsing fails
                }
                $description = $parsedMatch[2];
            } else {
                $description = $rawDesc;
            }
        }

        // Clean trailing @mentions and #hashtags and condense into a clean single paragraph
        $cleanLines = [];
        foreach (preg_split('/\R+/', trim($description)) ?: [] as $line) {
            $trimmedLine = trim($line);
            if ($trimmedLine === '') {
                continue;
            }
            if (preg_match('/^(?:[@#]\S+\s*)+$/u', $trimmedLine)) {
                continue;
            }
            $cleanLines[] = $trimmedLine;
        }

        $cleanDescription = implode(' ', $cleanLines);
        if (mb_strlen($cleanDescription) > 360) {
            $cleanDescription = rtrim(mb_substr($cleanDescription, 0, 357)).'...';
        }

        if (! $imageUrl) {
            return response()->json([
                'message' => 'Tidak dapat mengambil gambar dari tautan Instagram tersebut. Pastikan postingan bersifat publik.',
            ], 422);
        }

        return response()->json([
            'image_url' => $imageUrl,
            'image_urls' => $imageUrls,
            'posted_at' => $postedAt,
            'description' => $cleanDescription,
        ]);
    }

    /** @return array<string, mixed> */
    private function instagramEmbedContext(string $html): array
    {
        if (! preg_match('~"contextJSON"\s*:\s*~', $html, $matches, PREG_OFFSET_CAPTURE)) {
            return [];
        }

        $start = $matches[0][1] + strlen($matches[0][0]);
        if (($html[$start] ?? '') !== '"') {
            return [];
        }

        for ($end = $start + 1, $length = strlen($html); $end < $length; $end++) {
            if ($html[$end] === '\\') {
                $end++;

                continue;
            }
            if ($html[$end] !== '"') {
                continue;
            }

            try {
                $encodedContext = json_decode(substr($html, $start, $end - $start + 1), true, 512, JSON_THROW_ON_ERROR);
                $context = is_string($encodedContext) ? json_decode($encodedContext, true, 512, JSON_THROW_ON_ERROR) : null;

                return is_array($context) ? $context : [];
            } catch (JsonException) {
                return [];
            }
        }

        return [];
    }
}
