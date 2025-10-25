<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Empleado;
use App\Models\Persona;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Spatie\Permission\Models\Role; // Importamos el modelo de Rol

class EmpleadoController extends Controller
{
    /**
     * Almacena un nuevo Empleado (y sus entidades relacionadas).
     * Este es el "Registro de Empleado" que usará Angular.
     */
    public function store(Request $request)
    {
        // 1. Validación Fuerte
        // Esto valida los datos de las 3 tablas a la vez.
        $request->validate([
            // Persona
            'nombre_completo' => 'required|string|max:255',
            'ci' => 'required|string|max:20|unique:personas,ci',
            'telefono' => 'required|string|max:20',

            // User (Login)
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],

            // Empleado
            'usuario' => 'required|string|max:50|unique:empleados,usuario',
            'role_id' => 'required|integer|exists:roles,id' // Validamos que el Rol exista
        ]);

        // 2. Buscamos el Rol (Spatie)
        $role = Role::findById($request->role_id);

        // 3. Transacción de Base de Datos (La forma "PRO")
        // Esto asegura que si algo falla, no se crean registros a medias.
        DB::beginTransaction();
        try {
            // 3.1. Crear la Persona (Pilar 1)
            $persona = Persona::create([
                'nombre_completo' => $request->nombre_completo,
                'ci' => $request->ci,
                'telefono' => $request->telefono,
            ]);

            // 3.2. Crear el User (Para el Login)
            $user = User::create([
                'name' => $request->nombre_completo, // Usamos el nombre completo
                'email' => $request->email,
                'password' => Hash::make($request->password),
            ]);

            // 3.3. Crear el Empleado (Pilar 2 y Conexión)
            $empleado = Empleado::create([
                'id_persona' => $persona->id, // Conectamos con Persona
                'id_user' => $user->id,       // Conectamos con User
                'usuario' => $request->usuario,
                'fecha_contratacion' => now(), // Asignamos la fecha de hoy
            ]);

            // 3.4. Asignar el Rol de Spatie al User
            // Usamos el modelo 'User' de Laravel para Spatie, es el estándar.
            $user->assignRole($role);

            // 3.5. ¡Éxito! Confirmamos la transacción
            DB::commit();

            // 3.6. Devolvemos el empleado creado (no el user)
            // Opcional: podrías devolver el 'user' con el 'empleado' cargado.
            return response()->json($empleado, 201);

        } catch (\Exception $e) {
            // 3.7. ¡Error! Revertimos todo
            DB::rollBack();
            return response()->json([
                'message' => 'Error al crear el empleado.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
