import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// Importamos nuestras nuevas interfaces
import { Urbanizacion } from '../models/urbanizacion.model';
import { PaginatedResponse } from '../../core/models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class UrbanizacionService {
  private apiUrl = 'http://localhost:8000/api/urbanizaciones';

  constructor(private http: HttpClient) { }

  // Devuelve un objeto de paginación que contiene un array de Urbanizaciones
  getUrbanizaciones(): Observable<PaginatedResponse<Urbanizacion>> {
    return this.http.get<PaginatedResponse<Urbanizacion>>(this.apiUrl);
  }

  // Devuelve una única Urbanizacion
  getUrbanizacion(id: string): Observable<Urbanizacion> {
    return this.http.get<Urbanizacion>(`${this.apiUrl}/${id}`);
  }

  // Recibe datos parciales para crear una Urbanizacion y devuelve la nueva Urbanizacion creada
  crearUrbanizacion(data: Partial<Urbanizacion>): Observable<Urbanizacion> {
    return this.http.post<Urbanizacion>(this.apiUrl, data);
  }

  // Recibe el id y datos parciales para actualizar
  actualizarUrbanizacion(id: string, data: Partial<Urbanizacion>): Observable<Urbanizacion> {
    return this.http.put<Urbanizacion>(`${this.apiUrl}/${id}`, data);
  }

  // No devuelve contenido en el cuerpo de la respuesta (void)
  eliminarUrbanizacion(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
