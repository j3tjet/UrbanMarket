<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class ShowPromotions extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        $procedure = "
        DROP PROCEDURE IF EXISTS select_products_with_promotions_all;
        CREATE DEFINER=`root`@`localhost` PROCEDURE `select_products_with_promotions_all`()
        BEGIN
        SELECT discounts.id as discount_id, discounts.name as discountName, products.name as productName, discounts.cupon
        FROM products, discounts, promotions where promotions.discount_id = discounts.id and promotions.product_id = products.id
        ORDER BY discounts.id;
        END
        ";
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
        DROP PROCEDURE IF EXISTS select_products_with_promotions_all
        ";
        DB::unprepared($procedure);
    }
}
