<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Testing\Fluent\Concerns\Has;

class Empleado extends Model
{
    use HasFactory, HasUuids;

    protected $primaryKey = 'id_empleado';
    public $incrementing = false;
    protected $keyType = 'string';

    // ¡LA SOLUCIÓN!
    // Campos que SÍ se pueden llenar masivamente para Empleado.
    protected $fillable = [
        'id_persona',
        'id_user',
        'usuario',
        'clave_hash',
        'fecha_contratacion',
        // 'clave_hash' (¡No! la clave la maneja 'User')
    ];

    // Opcional: Si no usas timestamps
    // public $timestamps = false;

    // Relación (Recomendado): Un Empleado pertenece a un User
    public function user()
    {
        return $this->belongsTo(User::class, 'id_user');
    }

    // Relación (Recomendado): Un Empleado pertenece a una Persona
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona');
    }
}
