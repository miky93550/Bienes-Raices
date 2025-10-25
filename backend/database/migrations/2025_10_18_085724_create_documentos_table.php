<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('documentos', function (Blueprint $table) {
            $table->uuid('id_documento')->primary();
            $table->uuid('id_venta')->nullable();
            $table->uuid('id_lote')->nullable();
            $table->string('nombre_documento');
            $table->string('url_archivo');
            $table->string('tipo_documento'); // contrato, plano, escritura, etc.
            $table->timestamps();

            $table->foreign('id_venta')->references('id_venta')->on('ventas');
            $table->foreign('id_lote')->references('id_lote')->on('lotes');

        });
        DB::statement('ALTER TABLE documentos ADD CONSTRAINT chk_documento_asociado CHECK (id_venta IS NOT NULL OR id_lote IS NOT NULL)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('documentos');
    }
};
