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
        Schema::create('cuotas', function (Blueprint $table) {
            $table->uuid('id_cuota')->primary();
            $table->uuid('id_plan');
            $table->integer('numero_cuota');
            $table->decimal('monto_pagar', 12, 2);
            $table->decimal('capital', 12, 2);
            $table->decimal('interes', 12, 2);
            $table->date('fecha_vencimiento');
            $table->enum('estado_cuota', ['Pendiente', 'Pagada', 'Vencida'])->default('Pendiente');
            $table->date('fecha_pago')->nullable();
            $table->timestamps();

            $table->foreign('id_plan')->references('id_plan')->on('planes_pagos')->onDelete('cascade');
            $table->index(['fecha_vencimiento', 'estado_cuota']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cuotas');
    }
};
