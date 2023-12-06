<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\NotificationMail;
use App\Models\User;

class EmailController extends Controller
{
    public function sendEmailToAllUsers(Request $request)
    {
        $title = $request->input('title');
        $message = $request->input('message');
        echo $title;  
        $users = User::all();

        foreach ($users as $user) {
            Mail::to($user->email)->send(new NotificationMail($title, $message));
        }

        return response()->json(['message' => 'Correos electrónicos enviados a todos los usuarios registrados']);
    }
}
