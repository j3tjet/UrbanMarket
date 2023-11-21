<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class ShowProductsWithPromotions extends Migration
{
    public function up()
    {
        $procedure = "
        DROP PROCEDURE IF EXISTS select_products_with_promotions;
        CREATE PROCEDURE `select_products_with_promotions`(in id tinyint)
        BEGIN
        SELECT * FROM products, promotions where promotions.discount_id = id and products.id = promotions.product_id;
        END";
        DB::unprepared($procedure);
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        $procedure = "
        DROP PROCEDURE IF EXISTS select_products_with_promotions
        ";
        DB::unprepared($procedure);
    }
}
