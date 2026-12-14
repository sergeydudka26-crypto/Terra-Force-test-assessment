<?php

declare(strict_types=1);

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
        Schema::table('cars', function (Blueprint $table) {
            $table->dropForeign(['manufacturer_id']);
            $table->dropForeign(['dealer_id']);
        });

        Schema::table('cars', function (Blueprint $table) {
            $table->foreign('manufacturer_id')
                ->references('id')
                ->on('manufacturers')
                ->restrictOnDelete();

            $table->foreign('dealer_id')
                ->references('id')
                ->on('dealers')
                ->restrictOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cars', function (Blueprint $table) {
            $table->dropForeign(['manufacturer_id']);
            $table->dropForeign(['dealer_id']);
        });

        Schema::table('cars', function (Blueprint $table) {
            $table->foreign('manufacturer_id')
                ->references('id')
                ->on('manufacturers')
                ->cascadeOnDelete();

            $table->foreign('dealer_id')
                ->references('id')
                ->on('dealers')
                ->cascadeOnDelete();
        });
    }
};
