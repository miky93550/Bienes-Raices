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
        Schema::create('lotes', function (Blueprint $table) {
            $table->uuid('id_lote')->primary();
            $table->uuid('id_elemento');
            $table->uuid('id_manzano');
            $table->string('numero_lote'); // "Lote 12"
            $table->decimal('superficie_m2', 10, 2);
            $table->decimal('precio_actual', 12, 2);
            $table->enum('estado', ['Disponible', 'Reservado', 'Vendido'])->default('Disponible');
            $table->text('descripcion_ubicacion')->nullable();
            $table->timestamps();

            $table->foreign('id_elemento')->references('id_elemento')->on('elementos_mapeables')->onDelete('cascade');
            $table->foreign('id_manzano')->references('id_manzano')->on('manzanos')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lotes');
    }
};
