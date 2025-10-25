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
        Schema::create('planes_pagos', function (Blueprint $table) {
            $table->uuid('id_plan')->primary();
            $table->uuid('id_venta')->unique();
            $table->decimal('interes_anual', 5, 2);
            $table->integer('numero_cuotas');
            $table->decimal('monto_financiado', 12, 2);
            $table->decimal('monto_total_con_intereses', 12, 2);
            $table->timestamps();

            $table->foreign('id_venta')->references('id_venta')->on('ventas')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('planes_pagos');
    }
};
