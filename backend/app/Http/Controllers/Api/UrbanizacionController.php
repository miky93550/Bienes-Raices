<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Urbanizacion;
use Illuminate\Http\Request;

class UrbanizacionController extends Controller
{
    /**
     * Muestra una lista paginada de urbanizaciones.
     * Incluye las relaciones y el conteo de manzanos.
     */
    public function index()
    {
        // MEJORA: Añadimos withCount como sugeriste.
        return Urbanizacion::with('desarrollador')
                           ->withCount('manzanos', 'lotes')
                           ->latest()
                           ->paginate();
    }

    /**
     * Almacena una nueva urbanización.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'developer_id' => 'required|uuid|exists:developers,id',
            'name' => 'required|string|max:255|unique:urbanizations,name',
            'description' => 'required|string',
            'status' => 'required|in:available,sold,coming_soon',
            'geom' => 'nullable|array',
        ]);

        $urbanizacion = Urbanizacion::create($validated);
        // Cargamos la relación para devolver el objeto completo.
        return response()->json($urbanizacion->load('desarrollador'), 201);
    }

    /**
     * Muestra una urbanización específica.
     */
    public function show(Urbanizacion $urbanizacion)
    {
        // Laravel ya la encontró por nosotros.
        return $urbanizacion->load('desarrollador', 'manzanos');
    }

    /**
     * Actualiza una urbanización existente.
     */
    public function update(Request $request, Urbanizacion $urbanizacion)
    {
        $validated = $request->validate([
            'developer_id' => 'sometimes|required|uuid|exists:developers,id',
            'name' => 'sometimes|required|string|max:255|unique:urbanizations,name,'. $urbanizacion->id,
            'description' => 'sometimes|required|string',
            'status' => 'sometimes|required|in:available,sold,coming_soon',
            'geom' => 'sometimes|nullable|array',
        ]);

        $urbanizacion->update($validated);
        return response()->json($urbanizacion->load('desarrollador'));
    }

    /**
     * Elimina una urbanización.
     */
    public function destroy(Urbanizacion $urbanizacion)
    {
        $urbanizacion->delete();
        return response()->json(null, 204);
    }
}
