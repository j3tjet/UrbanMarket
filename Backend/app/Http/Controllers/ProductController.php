<?php

namespace App\Http\Controllers;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use DateTime;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $products = Product::all();

    // Agregar la URL completa de la imagen a cada producto
        foreach ($products as $product) {
        $product->image = url(Storage::url($product->image));
    }

    return response()->json(['data' => $products]);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request) //POST -> endpoint
    {   
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('images');
            $productPath = 'images/' . basename($imagePath);
        } else {
            $defaultImagePath = 'images/producto-sin-imagen.png';
            $productPath = Storage::url($defaultImagePath);
        }
        $product = new Product;
        $product -> name = $request -> name;
        $product -> code = $request -> code;
        $product -> description = $request -> description;
        $product -> price = $request -> price;
        $product -> stock = $request -> stock;
        $product -> brand = $request -> brand;
        $product -> provider = $request -> provider;
        $product->image = $productPath;
        $product -> category_id = $request -> category_id;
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
