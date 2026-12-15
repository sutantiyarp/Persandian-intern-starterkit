<?php

use App\Http\Middleware\HandleInertiaRequests;
use App\Models\Achievement;
use App\Models\Regulation;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Once;
use Inertia\Testing\AssertableInertia as Assert;

test('warm public requests reuse content and settings without database queries', function () {
    Achievement::factory()->create();
    Regulation::factory()->create();
    $this->get(route('home'))->assertOk();
    Once::flush();
    DB::enableQueryLog();

    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page
        ->has('achievements', 1)->has('regulations', 1)->missing('webinarEpisodes'));

    expect(DB::getQueryLog())->toBe([]);
    DB::disableQueryLog();
});

test('partial public requests fetch only the requested data', function () {
    DB::enableQueryLog();

    $this->get(route('home'), [
        'X-Inertia' => 'true',
        'X-Inertia-Version' => (new HandleInertiaRequests)->version(Request::create('/')),
        'X-Inertia-Partial-Component' => 'welcome',
        'X-Inertia-Partial-Data' => 'achievements',
    ])->assertJsonCount(0, 'props.achievements')->assertJsonMissingPath('props.regulations')
        ->assertJsonMissingPath('props.logoUrl')->assertJsonMissingPath('props.webinarEditionCount');

    $queries = collect(DB::getQueryLog())->pluck('query');
    expect($queries)->toHaveCount(1);
    expect($queries->first())->toContain('achievements');
    DB::disableQueryLog();
});

test('new edited and deleted achievements immediately refresh cached public and admin pages', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('achievements', 0));
    $data = Achievement::factory()->raw(['description' => 'New achievement']);

    $this->post(route('admin.achievements.store'), $data)->assertSessionHasNoErrors();
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('achievements.0.description', 'New achievement'));
    $achievement = Achievement::sole();
    $this->put(route('admin.achievements.update', $achievement), [...$data, 'description' => 'Updated achievement'])
        ->assertSessionHasNoErrors();
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('achievements.0.description', 'Updated achievement'));
    $this->get(route('admin.achievements.index'))->assertInertia(fn (Assert $page) => $page->where('achievements.0.description', 'Updated achievement'));
    $this->delete(route('admin.achievements.destroy', $achievement))->assertSessionHasNoErrors();

    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('achievements', 0));
    $this->get(route('dashboard'))->assertInertia(fn (Assert $page) => $page->where('totalAchievements', 0)->has('latestAchievements', 0));
});

test('new edited and deleted regulations immediately refresh cached public and admin pages', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('regulations', 0));
    $data = Regulation::factory()->raw(['title' => 'New regulation', 'sort_order' => 0]);

    $this->post(route('admin.regulations.store'), $data)->assertSessionHasNoErrors();
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('regulations.0.title', 'New regulation'));
    $regulation = Regulation::sole();
    $this->put(route('admin.regulations.update', $regulation), [...$data, 'title' => 'Updated regulation'])->assertSessionHasNoErrors();
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('regulations.0.title', 'Updated regulation'));
    $this->get(route('admin.regulations.index'))->assertInertia(fn (Assert $page) => $page->where('regulations.0.title', 'Updated regulation'));
    $this->delete(route('admin.regulations.destroy', $regulation))->assertSessionHasNoErrors();

    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('regulations', 0));
});

test('edition settings refresh the cached value immediately including zero and deletion', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('webinarEditionCount', 16));

    $this->patch(route('admin.webinar-editions.update'), ['webinar_edition_count' => 0])->assertSessionHasNoErrors();
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('webinarEditionCount', 0));
    $this->patch(route('admin.webinar-editions.update'), ['webinar_edition_count' => 21])->assertSessionHasNoErrors();
    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('webinarEditionCount', 21));
    Setting::where('key', Setting::WebinarEditionCountKey)->sole()->delete();

    $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->where('webinarEditionCount', 16));
});
