<?php

namespace App\Http\Controllers;

use App\models\Promotion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\models\Product;

class PromotionController extends Controller
{
    public function index(){
        $promotions = DB::select('CALL select_products_with_promotions_all()');
        return $promotions;
    }

    public function indexProducts(){
        $promotions = DB::select('CALL select_products()');
        return $promotions;
    }

    public function show(Request $request)
    {
        $promotions = DB::select('CALL select_products_with_promotions(?)', array($request->id));
        return $promotions;
    }

    public function getProductNames(){
       $productNames = Product::select('id', 'name')-> get();
       return $productNames;
    }

    
}