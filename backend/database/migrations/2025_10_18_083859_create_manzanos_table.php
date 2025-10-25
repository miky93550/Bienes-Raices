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
        Schema::create('manzanos', function (Blueprint $table) {
            $table->uuid('id_manzano')->primary();
            $table->uuid('id_elemento');
            $table->uuid('id_urbanizacion');
            $table->string('identificador'); // "Manzano A"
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
        Schema::dropIfExists('manzanos');
    }
};
