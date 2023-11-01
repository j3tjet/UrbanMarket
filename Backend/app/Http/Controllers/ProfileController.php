<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Auth;

class ProfileController extends Controller
{
    public function show()
    {
        $user = Auth::user(); // Obtén el usuario autenticado
        return view('profile', ['user' => $user]);
    }
}
