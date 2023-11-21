<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $table = 'products';
    protected $fillable = ['name', 'code', 'description', 'price', 'stock', 'brand', 'provider', 'image', 'category_id', 'updated_at', 'created_at'];
}