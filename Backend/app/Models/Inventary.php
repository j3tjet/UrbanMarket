<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inventary extends Model
{
    use HasFactory;

    protected $table = 'inventories';

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
