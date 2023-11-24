<?php

namespace App\Http\Controllers;

use App\models\Promotion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\models\Product;

class PromotionController extends Controller
{

    public function getProductNames(){
       $productNames = Product::select('id', 'name')-> get();
       return $productNames;
    }

    public function store(Request $request)
    {
        $promotion = new Promotion();
        $promotion->discount_id = $request->discount_id;
        $promotion->product_id = $request->product_id;
        $promotion->save();
        return $promotion;
    }

}