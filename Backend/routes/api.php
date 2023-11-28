<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HelloController;
use App\http\Controllers\DiscountController;
use App\http\Controllers\PromotionController;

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

Route::controller(DiscountController::class) -> group(function(){
    Route::get('/discounts','index');
    Route::post('/discount','store');
    Route::get('/discount/{id}','show');
    Route::put('/discount/{id}','update');
    Route::delete('/discount/{id}','destroy');
});

Route::controller(PromotionController::class) -> group(function(){
    Route::get('/promotions','index');
    Route::get('/promotionProducts','indexProducts');
    Route::post('/productsWithPromotions','show');
    Route::get('/promotions/product', 'getProductNames');
});

