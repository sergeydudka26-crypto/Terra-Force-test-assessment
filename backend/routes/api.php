<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CarController;
use App\Http\Controllers\DealerController;
use App\Http\Controllers\ManufacturerController;

Route::prefix('v1')->group(function () {
    Route::apiResource('manufacturers', ManufacturerController::class);
    Route::apiResource('dealers', DealerController::class);
    Route::apiResource('cars', CarController::class);
});
