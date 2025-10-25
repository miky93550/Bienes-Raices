<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Urbanizacion extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'urbanizations';

    protected $fillable = [
        'developer_id',
        'name',
        'description',
        'main_image_url',
        'status',
        'geom',
    ];

    protected $casts = [
        // Crucial para que Laravel maneje el GeoJSON como un array/objeto.
        'geom' => 'array',
    ];

    // Relación inversa: Una Urbanización pertenece a un Desarrollador (many-to-one)
    public function desarrollador()
    {
        return $this->belongsTo(Desarrollador::class, 'developer_id');
    }

    // Relación: Una Urbanización tiene muchos Manzanos
    public function manzanos()
    {
        return $this->hasMany(Manzano::class, 'urbanization_id');
    }

    // Relación: Una Urbanización tiene muchos Lotes
    public function lotes()
    {
        return $this->hasMany(Lote::class, 'urbanization_id');
    }
}
