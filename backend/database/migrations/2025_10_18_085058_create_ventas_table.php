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
        Schema::create('ventas', function (Blueprint $table) {
            $table->uuid('id_venta')->primary();
            $table->uuid('id_lote')->unique();
            $table->uuid('id_cliente');
            $table->uuid('id_empleado');
            $table->uuid('id_reserva')->nullable();
            $table->date('fecha_venta');
            $table->decimal('monto_total_congelado', 12, 2);
            $table->enum('tipo_pago', ['Contado', 'Plan']);
            $table->decimal('descuento_contado', 5, 2)->default(0);
            $table->timestamps();

            $table->foreign('id_lote')->references('id_lote')->on('lotes');
            $table->foreign('id_cliente')->references('id_cliente')->on('clientes');
            $table->foreign('id_empleado')->references('id_empleado')->on('empleados');
            $table->foreign('id_reserva')->references('id_reserva')->on('reservas');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ventas');
    }
};
