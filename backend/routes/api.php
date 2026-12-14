<?php

declare(strict_types=1);

use App\Http\Controllers\CarController;
use App\Http\Controllers\DealerController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\ManufacturerController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::apiResource('manufacturers', ManufacturerController::class);
    Route::apiResource('dealers', DealerController::class);
    Route::apiResource('cars', CarController::class);
    Route::apiResource('employees', EmployeeController::class);

});
