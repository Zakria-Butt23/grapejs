<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmailBuilderController;
Route::get('/', function () {
    return view('welcome');
});


Route::get('/builder', [EmailBuilderController::class, 'builder']);
Route::post('/builder/save', [EmailBuilderController::class, 'saveTemplate']);
Route::get('/send-test', [EmailBuilderController::class, 'sendTest']);