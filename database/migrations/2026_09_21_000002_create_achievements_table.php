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
        Schema::create('achievements', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('category_badge'); // e.g. 'Tingkat Nasional'
            $table->string('period_badge'); // e.g. '2025'
            $table->string('title');
            $table->text('description');
            $table->string('issuer_label'); // e.g. 'Pemberi: BSSN RI'
            $table->text('issuer_value');
            $table->text('image_url');
            $table->integer('order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('achievements');
    }
};
