<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('translates', function (Blueprint $table) {
            $table->id();
            $table->string('alias')->unique();
            $table->string('service');
            $table->text('english')->nullable();
            $table->text('ukrainian')->nullable();
            $table->text('spain')->nullable();
            $table->text('french')->nullable();
            $table->text('german')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('translates');
    }
};
