<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Persona extends Model
{
    use HasFactory, HasUuids;

    protected $primaryKey = 'id_persona';
    public $incrementing = false;
    protected $keyType = 'string';

    public function getCasts(): array
    {
        return [
            'id_persona' => 'string',
        ];
    }

    protected $fillable = [
        'nombre_completo',
        'ci',
        'telefono',
        'email',
        'google_id',
        'avatar',
    ];

    public function empleado()
    {
        return $this->hasOne(Empleado::class, 'persona_id', 'id_persona');
    }
    // Opcional: Si tu PK no es 'id' o no es autoincremental, defínelo.
    // public $incrementing = false;
    // protected $primaryKey = 'id_persona';

    // Opcional: Si no usas timestamps (created_at, updated_at)
    // public $timestamps = false;
}
