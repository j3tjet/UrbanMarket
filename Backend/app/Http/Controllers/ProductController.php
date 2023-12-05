<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $productos = Product::all();

        foreach ($productos as $producto) {
            $rutaImagen = storage_path("app/" . $producto->image);
            
            if (file_exists($rutaImagen)) {
                $imagenBase64 = base64_encode(file_get_contents($rutaImagen));
                $producto->imagen_base64 = $imagenBase64;
            } else {
                $producto->imagen_base64 = $rutaImagen; 
            }
        }

        return response()->json( $productos);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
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
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $product = Product::find($id);
        if ($product == null)
        {
            return response()->json([
                'error' => 'No se encontraron eventos con ese ID.',
            ], 404);
        }
        //$product = $this->translateProduct($product);
        return response()->json($product);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        //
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
        //
    }

    private function translateProduct($product)
    {
        $product->requisitos = $this->stringToArray($evento->requisitos);
        $product->premios = $this->stringToArray($evento->premios);
        $product->contactos = $this->stringToArray($evento->contactos);

        if ($evento->afiche == null)
            return $evento;

        $evento->afiche = $this->getImageURL($evento->id);
        return $evento;
    }
    public function getProducts($rowsPerPage)
    {
        $products = Product::with(['promotions.discount'])
        ->paginate($perPage = $rowsPerPage, $columns = ['*'], $pageName = 'products');
        return response()->json($products);
    }
}
