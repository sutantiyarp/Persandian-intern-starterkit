<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Replace the legacy card fields and discard their data as requested.
     */
    public function up(): void
    {
        DB::table('achievements')->delete();

        $legacyColumns = ['slug', 'category_badge', 'period_badge', 'title', 'issuer_label', 'issuer_value', 'order'];

        foreach (Schema::getIndexes('achievements') as $index) {
            if (! $index['primary'] && array_intersect($index['columns'], $legacyColumns)) {
                Schema::table('achievements', function (Blueprint $table) use ($index) {
                    if ($index['unique']) {
                        $table->dropUnique($index['name']);
                    } else {
                        $table->dropIndex($index['name']);
                    }
                });
            }
        }

        Schema::table('achievements', function (Blueprint $table) use ($legacyColumns) {
            $table->dropColumn($legacyColumns);
            $table->date('posted_at');
            $table->index(['posted_at', 'id']);
        });
    }

    /**
     * Deleted legacy content cannot be restored by a schema rollback.
     */
    public function down(): void
    {
        throw new RuntimeException('This migration discards legacy achievement data. Restore a database backup or use a forward migration.');
    }
};
