<?php

namespace App\Http\Controllers;
use App\Http\Controllers\PromotionController;
use App\Http\Controllers\DiscountController;
use Illuminate\Http\Request;

class MarketingController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */

    public function store(Request $request)
    {
        $promotion = new PromotionController();

        $promotionDiscount = new DiscountController();
        $respuesta = $promotionDiscount->store($request);
        $newRequest = new Request(['discount_id' => $respuesta, 
        'product_id' => $request -> get('id')
        ]);
        $promotion->store($newRequest);
        return $newRequest;
    }

}
