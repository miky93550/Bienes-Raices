<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role; // ¡Importante!

class RoleController extends Controller
{
    /**
     * Devuelve una lista de todos los roles para el frontend (Angular).
     * Este es el método que soluciona tu error en Angular.
     */
    public function index()
    {
        // ¡LA SOLUCIÓN!
        // Usamos select() para obtener OBJETOS con id y name.
        $roles = Role::select('id', 'name')->get();

        // Esto devuelve: [{id: 1, name: 'Gerente'}, {id: 2, name: 'Vendedor'}]
        // ¡Esto SÍ coincide con tu interfaz Role[] en Angular!
        return response()->json($roles);
    }

    // (Puedes tener tus otros métodos 'store', 'update', 'destroy' aquí
    // del CRUD de Roles, pero el 'index' es el que Angular usa
    // para el <select> del registro.)
}
