<?php

use App\Models\User;

test('monthly incident management page is no longer available', function () {
    $this->actingAs(User::factory()->create())
        ->get('/admin/monthly-incidents')
        ->assertNotFound();
});
