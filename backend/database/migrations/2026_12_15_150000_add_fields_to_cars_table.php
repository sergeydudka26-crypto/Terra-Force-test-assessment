<?php

declare(strict_types=1);

use App\Enums\CarStatus;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('cars', function (Blueprint $table) {
            $table->integer('engine_volume')->nullable();
            $table->string('status')->default(CarStatus::InStock->value);
            $table->string('transmission');
            $table->string('drive_type');
            $table->string('fuel_type');
            $table->string('body_type');
            $table->string('trim_level');
            $table->string('condition');
            $table->integer('year');
            $table->integer('price');
        });
    }

    public function down(): void
    {
        Schema::table('cars', function (Blueprint $table) {
            $table->dropColumn([
                'engine_volume',
                'status',
                'transmission',
                'drive_type',
                'fuel_type',
                'body_type',
                'trim_level',
                'condition',
                'year',
                'price',
            ]);
        });
    }
};
