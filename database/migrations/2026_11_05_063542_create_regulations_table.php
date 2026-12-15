<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('regulations', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('badge');
            $table->string('file_meta')->nullable();
            $table->string('key_points_title')->nullable();
            $table->json('key_points');
            $table->text('file_url');
            $table->string('download_label');
            $table->boolean('is_regional')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE regulations ENABLE ROW LEVEL SECURITY');
            DB::statement('CREATE POLICY regulations_public_read ON regulations FOR SELECT USING (true)');
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('regulations');
    }
};
