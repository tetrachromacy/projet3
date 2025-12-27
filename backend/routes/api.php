<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\ProfessorController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Admin Routes
    Route::group(['prefix' => 'admin'], function () {
        // Professors
        Route::get('professors', [AdminController::class, 'indexProfessors']);
        Route::post('professors', [AdminController::class, 'storeProfessor']);
        Route::put('professors/{id}', [AdminController::class, 'updateProfessor']);
        Route::delete('professors/{id}', [AdminController::class, 'destroyProfessor']);

        // Majors (Filières)
        Route::get('majors', [AdminController::class, 'indexMajors']);
        Route::post('majors', [AdminController::class, 'storeMajor']);
        Route::delete('majors/{id}', [AdminController::class, 'destroyMajor']);

        // Groups
        Route::get('groups', [AdminController::class, 'indexGroups']);
        Route::post('groups', [AdminController::class, 'storeGroup']);
        Route::delete('groups/{id}', [AdminController::class, 'destroyGroup']);

        // Modules
        Route::get('modules', [AdminController::class, 'indexModules']);
        Route::post('modules', [AdminController::class, 'storeModule']);
        Route::delete('modules/{id}', [AdminController::class, 'destroyModule']);

        // All Courses
        Route::get('courses', [AdminController::class, 'allCourses']);
    });

    // Professor Routes
    Route::group(['prefix' => 'professor'], function () {
        Route::get('courses', [ProfessorController::class, 'index']);
        Route::post('upload', [ProfessorController::class, 'store']);
        Route::delete('courses/{id}', [ProfessorController::class, 'destroy']);
    });
});

// Public Routes (Student Access)
Route::get('/public/courses', [\App\Http\Controllers\Api\PublicController::class, 'index']);
Route::get('/public/majors', [\App\Http\Controllers\Api\PublicController::class, 'majors']);
Route::get('/public/modules', [\App\Http\Controllers\Api\PublicController::class, 'modules']);
Route::get('/public/groups', [\App\Http\Controllers\Api\PublicController::class, 'groups']);
