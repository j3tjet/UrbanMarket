<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HelloController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\FAQController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get ('/hello', [HelloController::class, 'hello']);
Route::get('/profile', [UserController::class, 'profile']);

Route::post('/agregar-pregunta',[FAQController::class, "store"]);
Route::get('/faqs',[FAQController::class, "getFaq"]);

Route::post('/editar-pregunta/{id}',[FAQController::class, "update"]);
Route::delete('/{id}',[FAQController::class, "delete"]);