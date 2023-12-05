<?php

namespace App\Http\Controllers;

use App\Models\CorreoElectronico;
use App\Models\Notification;
use Illuminate\Http\Request;
use App\Mail\userMail;
use Illuminate\Support\Facades\Mail;
use App\models\Discount;
use App\models\Product;
use App\models\Promotion;
use Illuminate\Support\Facades\DB;

class EmailController extends Controller
{
    public function index($id)
    {
      $product = $discount = Discount::find($id);


      // echo $product;

        Mail::to('mariananatv@gmail.com')
        ->send(new userMail($product));
        
        $request = new Notification();
        $request->message = "g";
        $request->user_id = 1;
      
        
        // Asegúrate de devolver un objeto o un valor válido aquí
        return $request; // o lo que sea necesario devolver
    }
   
   
}