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
        Schema::create('historial_precios_lotes', function (Blueprint $table) {
            $table->uuid('id_historial')->primary();
            $table->uuid('id_lote');
            $table->uuid('id_empleado');
            $table->decimal('precio_anterior', 12, 2);
            $table->decimal('precio_nuevo', 12, 2);
            $table->timestamp('fecha_cambio')->useCurrent();
            $table->timestamps();

            $table->foreign('id_lote')->references('id_lote')->on('lotes')->onDelete('cascade');
            $table->foreign('id_empleado')->references('id_empleado')->on('empleados')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('historial_precios_lote');
    }
};
