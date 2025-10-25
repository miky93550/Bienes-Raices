<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\EmpleadoController;
use App\Http\Controllers\Api\RoleController;
use App\Http\Controllers\Api\UrbanizacionController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Controllers\CsrfCookieController;

/*
|--------------------------------------------------------------------------
| RUTAS PÚBLICAS (Sin autenticación)
|--------------------------------------------------------------------------
*/

// 1. Obtener CSRF cookie (Fundamental para que Sanctum funcione)
Route::get('/sanctum/csrf-cookie', [CsrfCookieController::class, 'show']);
// 2. Ruta de Login
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| RUTAS PROTEGIDAS (Requieren autenticación)
|--------------------------------------------------------------------------
|
| Todas las rutas aquí dentro SÓLO funcionan si el usuario
| ya inició sesión (Angular envía la cookie automáticamente).
|
*/
Route::middleware('auth:sanctum')->group(function () {

    // 3. Obtener el usuario actual
    Route::get('/user', function (Request $request) {
        // La forma "PRO": Devolvemos el User Y sus relaciones (Empleado y Roles)
        return $request->user()->load(['empleado', 'roles']);
    });

    // 4. Ruta de Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // 5. Ruta de Registro de Empleados
    Route::post('/empleados', [EmpleadoController::class, 'store']);

    // 6. Ruta para obtener la lista de Roles (para los <select> de Angular)
    Route::get('/roles', [RoleController::class, 'index']);

    // 7. Obtener la lista de usuarios (para tu UserListComponent)
    Route::get('/users', [UserController::class, 'index']);

    // 8. Asignar roles a un usuario
    Route::put('/users/{id}/assign-roles', [UserController::class, 'assignRoles']);

    // 9. Obtener la lista de urbanizaciones
    Route::get('/urbanizaciones', [UrbanizacionController::class, 'index']);
});
