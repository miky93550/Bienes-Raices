// Esta es la interfaz para los roles de Spatie
export interface Role {
  id: number;
  name: string;
  // puedes agregar 'permisos' si también los cargas
}

// Esta es la interfaz para tu modelo Empleado
export interface Empleado {
  id: number;
  id_persona: number;
  id_user: number;
  usuario: string;
  fecha_contratacion: string;
  // Aquí puedes cargar la relación 'persona' si la necesitas
}

// Esta es la interfaz principal de User
// Coincide con lo que devuelve tu /api/user (Paso 2)
export interface User {
  id: number;
  name: string; // De la tabla 'users'
  email: string; // De la tabla 'users'

  // Relaciones cargadas (¡La parte PRO!)
  empleado: Empleado | null; // El objeto Empleado relacionado
  roles: Role[]; // Un array de Roles (de Spatie)
}
