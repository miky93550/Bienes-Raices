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
        Schema::create('calles_areas_comunes', function (Blueprint $table) {
            $table->uuid('id_calle_area')->primary();
            $table->uuid('id_elemento');
            $table->uuid('id_urbanizacion');
            $table->enum('tipo', ['calle', 'area_comun']);
            $table->string('tipo_via')->nullable(); // Para calles
            $table->string('tipo_area')->nullable(); // Para áreas comunes
            $table->timestamps();

            $table->foreign('id_elemento')->references('id_elemento')->on('elementos_mapeables')->onDelete('cascade');
            $table->foreign('id_urbanizacion')->references('id_urbanizacion')->on('urbanizaciones')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('calles_areas_comunes');
    }
};
