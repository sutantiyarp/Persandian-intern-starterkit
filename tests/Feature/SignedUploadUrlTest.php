<?php

use App\Models\User;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;

test('creates a signed upload URL for an authenticated administrator', function () {
    config()->set('services.supabase', [
        'url' => 'https://supabase.test',
        'service_role_key' => 'test-service-role-key',
        'storage_bucket' => 'portal-assets',
    ]);

    Http::preventStrayRequests();
    Http::fake([
        'https://supabase.test/storage/v1/object/upload/sign/portal-assets/achievements/*' => Http::response([
            'url' => '/object/upload/sign/portal-assets/achievements/upload.png?token=signed-token',
        ]),
    ]);

    $response = $this->actingAs(User::factory()->create())->postJson(route('admin.storage.signed-upload'), [
        'directory' => 'achievements',
        'extension' => 'png',
        'mime_type' => 'image/png',
        'size' => 1024,
    ]);

    $response
        ->assertOk()
        ->assertJsonPath('signed_url', 'https://supabase.test/storage/v1/object/upload/sign/portal-assets/achievements/upload.png?token=signed-token');

    expect($response->json('public_url'))->toStartWith('https://supabase.test/storage/v1/object/public/portal-assets/achievements/');

    Http::assertSent(fn (Request $request) => $request->method() === 'POST'
        && str_starts_with($request->url(), 'https://supabase.test/storage/v1/object/upload/sign/portal-assets/achievements/'));
});

test('redirects guests before creating a signed upload URL', function () {
    $response = $this->postJson(route('admin.storage.signed-upload'), []);

    $response->assertUnauthorized();
});
