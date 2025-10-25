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
        Schema::create('pagos', function (Blueprint $table) {
            $table->uuid('id_pago')->primary();
            $table->uuid('id_reserva')->nullable();
            $table->uuid('id_cuota')->nullable();
            $table->decimal('monto', 12, 2);
            $table->date('fecha_pago');
            $table->string('metodo_pago');
            $table->string('concepto');
            $table->string('comprobante')->nullable();
            $table->timestamps();

            $table->foreign('id_reserva')->references('id_reserva')->on('reservas');
            $table->foreign('id_cuota')->references('id_cuota')->on('cuotas');

        });
        DB::statement('ALTER TABLE pagos ADD CONSTRAINT chk_pago_tipo CHECK (id_reserva IS NOT NULL OR id_cuota IS NOT NULL)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pagos');
    }
};
