<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Persona;
use App\Models\Empleado;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::beginTransaction();
        try {
            // 1. Crear el Rol de Gerente (si no existe)
            $rolGerente = Role::firstOrCreate(['name' => 'Gerente']);

            // 2. Crear la Persona
            $persona = Persona::create([
                'nombre_completo' => 'Miguel Admin',
                'ci' => '7979677',
                'telefono' => '73388851',
            ]);

            // 3. Crear el User (para el login)
            $user = User::create([
                'name' => 'Miguel Admin',
                'email' => 'miguelchallcosantos123@gmail.com',
                'password' => Hash::make('12345678'), // ¡Tu contraseña!
            ]);

            // 4. Crear el Empleado (la conexión)
            Empleado::create([
                'id_persona' => $persona->id_persona,
                'id_user' => $user->id,
                'usuario' => 'admin',
                'clave_hash' => $user->password,
                'fecha_contratacion' => now(),
            ]);

            // 5. Asignar el Rol
            $user->assignRole($rolGerente);

            DB::commit();

        } catch (\Exception $e) {
            DB::rollBack();
            // Manejar el error
            throw $e;
        }
    }
}
