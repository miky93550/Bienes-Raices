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
        Schema::create('urbanizaciones', function (Blueprint $table) {
            $table->uuid('id_urbanizacion')->primary();
            $table->uuid('id_elemento');
            $table->string('departamento');
            $table->string('provincia');
            $table->string('municipio');
            $table->timestamps();

            $table->foreign('id_elemento')->references('id_elemento')->on('elementos_mapeables')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('urbanizaciones');
    }
};
