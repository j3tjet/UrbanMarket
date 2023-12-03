<?php

namespace App\Http\Controllers;
use App\models\Discount;
use App\models\Product;
use App\models\Promotion;
use Illuminate\Support\Facades\DB;

use Illuminate\Http\Request;

class PromotionController extends Controller
{
    public function getProductNames(){
        $productNames = Product::select('id', 'name')-> get();
        return $productNames;
     }

     public function getProductsThisPromotion($id){
        $products = DB::table('promotions')->select('*')->where('discount_id', $id)->get();
        return $products;
     }
}
