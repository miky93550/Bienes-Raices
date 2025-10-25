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
        Schema::create('reservas', function (Blueprint $table) {
            $table->uuid('id_reserva')->primary();
            $table->uuid('id_lote');
            $table->uuid('id_cliente');
            $table->uuid('id_empleado');
            $table->timestamp('fecha_creacion')->useCurrent();
            $table->timestamp('fecha_expiracion')->nullable();
            $table->decimal('monto_inicial', 12, 2);
            $table->enum('estado', ['Activa', 'Expirada', 'Completada'])->default('Activa');
            $table->timestamps();

            $table->foreign('id_lote')->references('id_lote')->on('lotes');
            $table->foreign('id_cliente')->references('id_cliente')->on('clientes');
            $table->foreign('id_empleado')->references('id_empleado')->on('empleados');

            $table->index(['id_lote', 'estado']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservas');
    }
};
