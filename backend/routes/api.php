<?php

declare(strict_types=1);

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\DealerController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\ManufacturerController;
use App\Http\Controllers\SaleController;
use App\Http\Controllers\TranslateController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::post('auth/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('auth/logout', [AuthController::class, 'logout']);
        Route::get('auth/me', [AuthController::class, 'me']);

        Route::apiResource('users', UserController::class);

        Route::apiResource('manufacturers', ManufacturerController::class);
        Route::apiResource('dealers', DealerController::class);
        Route::apiResource('cars', CarController::class);
        Route::apiResource('employees', EmployeeController::class);
        Route::apiResource('sales', SaleController::class)->only(['index', 'show']);
        
        Route::apiResource('translates', TranslateController::class);
    });
});
