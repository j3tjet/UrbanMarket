<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use DateTime;
use App\Models\Product;
use Illuminate\Http\Request;


class EditProduct extends Controller
{
    public function edit($id)
    {
        $product = Product::findOrFail($id);

       
        return view('productos.editar', compact('pr$product'));
    }


    public function update(Request $request, $id)
    {
        // Validar los datos del formulario
        $request->validate([
            'name' => 'required',
            'code' => 'required',
            'description' => 'required',
            'price' => 'required|numeric',
            'brand' => 'required',
            'provider' => 'required',
            
        ]);

        
        $product = Producto::findOrFail($id);

        // Actualizar los campos del pr$product
        $product->name = $request->input('name');
        $product->code = $request->input('code');
        $product->description = $request->input('description');
        $product->price = $request->input('price');
        $product-> brand = $request->input('brand');
        $product-> provider= $request->input('provider');
        

        
        $product->save();

        // Redireccionar a una página de confirmación 
        return redirect()->route('productos.index')->with('success', 'Producto actualizado correctamente');
    }
}