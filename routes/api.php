<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\DashboardStatsController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\BorrowingController;

/*
|--------------------------------------------------------------------------
| Public Routes (Guest)
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Authenticated)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    // Authentication
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Books CRUD
    Route::apiResource('books', BookController::class);

    // Borrowings CRUD
    Route::apiResource('borrowings', BorrowingController::class);
    Route::put('/borrowings/{id}/return', [BorrowingController::class, 'returnBook']);

    // Users CRUD (admin only)
    Route::apiResource('users', UserController::class);

    // Dashboard stats
    Route::get('/dashboard-stats', [DashboardStatsController::class, 'index']);
});
