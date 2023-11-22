<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateFrequentlyAskedQuestionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('frequently_asked_questions', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('answer');
            $table->dateTime('date');
            $table->foreignId('user_id')->references('id')->on('users')->onDelete('restrict')->onUpdate('cascade');
            $table->timestamps();
        });
        DB::table('frequently_asked_questions')->insert([
            ['title' => '¿Cuáles son las opciones de pago disponibles?', 'answer' => 'Aceptamos tarjetas de crédito/débito, PayPal y otros métodos de pago seguros.', 'date' => now(), 'user_id' => 1],
            ['title' => '¿Cuánto tiempo tarda en llegar mi pedido?', 'answer' => 'El tiempo de envío varía según la ubicación. Consulta nuestra página de envíos para obtener más detalles.', 'date' => now(), 'user_id' => 1],
            ['title' => '¿Puedo realizar cambios o devoluciones?', 'answer' => 'Sí, ofrecemos opciones de cambio y devolución. Consulta nuestra política de devoluciones para obtener más información.', 'date' => now(), 'user_id' => 1],
            ['title' => '¿Los productos vienen con garantía?', 'answer' => 'Sí, ofrecemos garantía en nuestros productos. Consulta la página de garantía para conocer los detalles específicos.', 'date' => now(), 'user_id' => 1],
            ['title' => '¿Puedo modificar o cancelar mi pedido después de realizar la compra?', 'answer' => 'Lamentablemente, no podemos garantizar modificaciones o cancelaciones una vez que se ha realizado el pedido debido a nuestro procesamiento rápido.', 'date' => now(), 'user_id' => 1],

        ]);


    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('frequently_asked_questions');
    }
}
