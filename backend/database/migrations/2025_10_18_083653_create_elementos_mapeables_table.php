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
        Schema::create('elementos_mapeables', function (Blueprint $table) {
            $table->uuid('id_elemento')->primary();
            $table->string('nombre');
            $table->json('geometria_poligono'); // GeoJSON
            $table->enum('tipo', ['urbanizacion', 'manzano', 'lote', 'calle', 'area_comun']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('elementos_mapeables');
    }
};
