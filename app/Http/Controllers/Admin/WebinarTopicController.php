<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class WebinarTopicController extends Controller
{
    /**
     * Store a new taxonomy topic for webinar materials.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'topic' => ['required', 'string', 'max:100'],
        ]);
        $topic = trim($validated['topic']);
        $topics = Setting::webinarTopics();

        if (! in_array($topic, $topics, true)) {
            $topics[] = $topic;
            Setting::setWebinarTopics($topics);
        }

        return back()->with('success', 'Tag taksonomi berhasil ditambahkan.');
    }
}
