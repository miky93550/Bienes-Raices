<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Muestra una lista paginada de usuarios.
     */
    public function index()
    {
        // Cargamos usuarios con sus relaciones
        $users = User::with(['empleado', 'roles'])
                     ->paginate(10); // O como quieras paginar

        return response()->json($users);
    }

    /**
     * Asigna roles a un usuario específico.
     * Este es el método que llama tu frontend.
     */
    public function assignRoles(Request $request, string $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'roles' => 'required|array',
            'roles.*' => 'string|exists:roles,name' // Valida que cada rol exista
        ]);

        $roleNames = $request->input('roles');

        // ¡LA MAGIA DE SPATIE!
        // Sincroniza los roles del usuario basado en sus nombres.
        // Quitará los que no estén en la lista y añadirá los nuevos.
        $user->syncRoles($roleNames);

        return response()->json([
            'message' => 'Roles actualizados exitosamente.',
            'user' => $user->load('roles') // Devuelve el usuario actualizado
        ]);
    }
}
