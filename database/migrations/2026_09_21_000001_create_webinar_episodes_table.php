<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('webinar_episodes', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('edition_roman'); // e.g. 'XVI'
            $table->string('title');
            $table->string('date'); // e.g. '18 Aug 2026'
            $table->text('theme');
            $table->string('speaker');
            $table->string('mc')->nullable();
            $table->string('moderator')->nullable();
            $table->text('core_note'); // Rangkuman materi singkat
            $table->text('thumbnail_url'); // Poster URL
            $table->text('recording_url')->nullable(); // Link video YouTube
            $table->text('materials_url')->nullable(); // Link materi PDF
            $table->text('certificate_url')->nullable();
            $table->json('topics')->nullable(); // Array topik taksonomi
            $table->integer('order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('webinar_episodes');
    }
};
