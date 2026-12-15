<?php

test('public registration screen is disabled because admins create accounts', function () {
    $response = $this->get('/register');

    $response->assertNotFound();
});

test('guests cannot create privileged accounts through public registration', function () {
    $response = $this->post('/register', [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'role' => 'superadmin',
    ]);

    $response->assertNotFound();
    $this->assertGuest();
    $this->assertDatabaseCount('users', 0);
});
