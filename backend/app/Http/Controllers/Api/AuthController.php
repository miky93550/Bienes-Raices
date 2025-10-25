<?php
namespace App\Http\Controllers\Api;

// 2. Importa las clases que SÍ usa este controlador
use App\Http\Controllers\Controller; // Importante para 'extends Controller'
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

// 3. Define la clase del controlador
class AuthController extends Controller
{
    /**
     * Maneja la petición de inicio de sesión.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::attempt($request->only('email', 'password'))) {
            $request->session()->regenerate(); // Regenera la sesión por seguridad

            // Devuelve el usuario autenticado como JSON
            return response()->json([
                'message' => 'Login successful', // Mensaje opcional
                'user' => Auth::user()          // Información del usuario
            ]);
        }

        // Si el login falla, lanza una excepción de validación
        throw ValidationException::withMessages([
            'email' => ['Las credenciales proporcionadas son incorrectas.'], // Mensaje en español
        ]);
    }

    /**
     * Maneja la petición de cierre de sesión.
     */
    public function logout(Request $request)
    {
        // Usa el guard 'web' porque Sanctum SPA usa sesiones web
        Auth::guard('web')->logout();

        $request->session()->invalidate(); // Invalida la sesión actual
        $request->session()->regenerateToken(); // Regenera el token CSRF

        return response()->json(['message' => 'Cierre de sesión exitoso']); // Mensaje en español
    }
}
