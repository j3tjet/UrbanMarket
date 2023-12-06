<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProfileImage;
use App\Models\User;

class ProfileImageController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'user_id' => 'required|exists:users,id', // Asegúrate de que user_id sea un ID válido en la tabla de usuarios
        ]);

        $image = $request->file('image');
        $imageData = file_get_contents($image->path());

        // Crea la imagen asociada al usuario
        $newImage = ProfileImage::create([
            'image_data' => $imageData,
            'user_id' => $request->input('user_id'),
        ]);

        $imageId = $newImage->id;

        return response()->json(['imageId' => $imageId]);
    }
    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($userId)
{
    try {
        $user = User::find($userId);

        if (!$user) {
            abort(404);
        }

        $image = $user->profileImage;

        if (!$image) {
            return null;
        }

        return response()->make($image->image_data, 200, [
            'Content-Type' => 'image/png',
            'Content-Disposition' => 'inline; filename="' . $image->filename . '"',
        ]);
    } catch (\Exception $e) {
        \Log::error('Error al mostrar la imagen: ' . $e->getMessage());

        return response()->json(['error' => 'Error al mostrar la imagen'], 500);
    }
}

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        try {
            $image = ProfileImage::findOrFail($id);
            $image->delete();

            return response()->json(['message' => 'Imagen eliminada correctamente']);
        } catch (\Exception $e) {
            \Log::error('Error al eliminar la imagen: ' . $e->getMessage());

            return response()->json(['error' => 'Error al eliminar la imagen'], 500);
        }
    }
}
