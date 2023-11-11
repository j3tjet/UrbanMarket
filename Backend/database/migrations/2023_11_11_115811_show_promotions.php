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
        CREATE DEFINER=`root`@`localhost` PROCEDURE `select_products_with_promotions_all`()
        BEGIN
        SELECT * FROM discounts where type_discount = 0;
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
