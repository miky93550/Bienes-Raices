<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('clientes', function (Blueprint $table) {
            $table->uuid('id_cliente')->primary();
            $table->uuid('id_persona');
            $table->string('direccion');
            $table->timestamps();

            $table->foreign('id_persona')->references('id_persona')->on('personas')->onDelete('cascade');
            $table->unique('id_persona'); // Una persona solo puede ser un cliente
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clientes');
    }
};
