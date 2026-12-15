<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        DB::statement('DROP INDEX IF EXISTS users_single_superadmin_unique');
        DB::table('users')->update(['role' => 'admin']);
    }

    /**
     * Restore the former uniqueness constraint; previous role assignments cannot be recovered.
     */
    public function down(): void
    {
        DB::statement("CREATE UNIQUE INDEX users_single_superadmin_unique ON users (role) WHERE role = 'superadmin'");
    }
};
