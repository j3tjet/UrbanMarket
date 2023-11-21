<?php

namespace App\Http\Controllers;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use DateTime;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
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
    public function store(Request $request) //POST -> endpoint
    {   
        $product = new Product;
        $product -> name = $request -> name;
        $product -> code = $request -> code;
        $product -> description = $request -> description;
        $product -> price = $request -> price;
        $product -> stock = $request -> stock;
        $product -> brand = $request -> brand;
        $product -> provider = $request -> provider;
        $product->image = $request->input('image');
        if($request->hasfile('image'))
        {
            $imagen = $request->file('image');

            if ($imagen->getMimeType() != 'image/jpeg'
                && $imagen->getMimeType() != 'image/png'
                && $imagen->getMimeType() != 'image/tiff'
                && $imagen->getMimeType() != 'image/bmp'
                && $imagen->getMimeType() != 'image/jpg'
                )
            {
                return 'image';
            }
        

            $product -> image = base64_encode(file_get_contents($imagen->path()));
        }
        $product -> category_id = $request -> category_id;
        $product -> updated_at = $request -> updated_at;
        $product -> created_at = $request -> created_at;
        $product->save();
        return response()->json(['message' => 'Product created successfully'], 201);
    }
    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function show(Product $product)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function edit(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Product $product)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function destroy(Product $product)
    {
        //
    }
}
