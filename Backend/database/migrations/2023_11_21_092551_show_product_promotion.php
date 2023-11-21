<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class ShowProductPromotion extends Migration
{
    
    public function up()
    {
        $procedure = "
        DROP PROCEDURE IF EXISTS select_products;
        CREATE PROCEDURE `select_products`()
        BEGIN
        SELECT * FROM products;
        END";
        DB::unprepared($procedure);
    }

        public function down()
    {
        $procedure = "
        DROP PROCEDURE IF EXISTS select_products;
        ";
        DB::unprepared($procedure);
    }
}
