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
        Schema::create('empleados', function (Blueprint $table) {
            $table->uuid('id_empleado')->primary();

            // Conecta con Persona (¡Bien!)
            $table->foreignUuid('id_persona')
                ->unique()
                ->constrained('personas', 'id_persona')
                ->onDelete('cascade');

            // ¡¡ESTA ES LA LÍNEA QUE TE FALTA!!
            // ¡¡El error "Unknown column 'id_user'" se debe a que estas 3 líneas no existen!!
            $table->foreignId('id_user')
                ->unique()
                ->constrained('users') // FK a users.id
                ->onDelete('cascade');

            $table->string('usuario')->unique();
            $table->string('clave_hash');
            $table->date('fecha_contratacion');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('empleados');
    }
};
