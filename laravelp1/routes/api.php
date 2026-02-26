<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuthController;

// Public routes
Route::post('/users', [UserController::class, 'register']);
Route::post('/users/login', [AuthController::class, 'login']);

// Protected routes (require JWT)
Route::middleware('jwt.auth')->group(function () {
    Route::get('/users', [UserController::class, 'getAll']);
    Route::get('/users/email/ascending', [UserController::class, 'getEmailAscending']);
    Route::get('/users/email/descending', [UserController::class, 'getEmailDescending']);
    Route::get('/users/name/ascending', [UserController::class, 'getNameAscending']);
    Route::get('/users/name/descending', [UserController::class, 'getNameDescending']);
    Route::post('/users/refresh', [AuthController::class, 'refresh']);
    Route::post('/users/logout', [AuthController::class, 'logout']);
});