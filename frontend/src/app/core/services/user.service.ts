import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { PaginatedResponse } from '../models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // La URL base para los endpoints de usuarios en tu API de Laravel
  private apiUrl = 'http://localhost:8000/api/users';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene una lista paginada de todos los usuarios del sistema.
   * La respuesta incluye la información de paginación y un array de usuarios.
   * @returns Un Observable con la respuesta paginada.
   */
  getUsers(): Observable<PaginatedResponse<User>> {
    return this.http.get<PaginatedResponse<User>>(this.apiUrl);
  }

  /**
   * Asigna o actualiza los roles de un usuario específico.
   * Envía un array con los nombres de los roles que el usuario debe tener.
   * El backend se encarga de sincronizarlos (añadir los nuevos y quitar los sobrantes).
   * @param userId El ID del usuario a modificar.
   * @param roles Un array de strings con los nombres de los roles (ej: ['Administrador', 'Vendedor']).
   * @returns Un Observable con los datos del usuario actualizado.
   */
  assignRoles(userId: string, roles: string[]): Observable<User> {
    // La API espera un objeto con una clave 'roles' que contenga el array.
    const body = { roles: roles };
    return this.http.put<User>(`${this.apiUrl}/${userId}/roles`, body);
  }
}
