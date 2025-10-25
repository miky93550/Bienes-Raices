// src/app/services/manzano.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Manzano } from '../models/manzano.model';
import { PaginatedResponse } from '../../core/models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class ManzanoService {
  private apiUrl = 'http://localhost:8000/api/manzanos';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene una lista paginada de manzanos.
   * Opcionalmente puede filtrar por el ID de la urbanización.
   * @param urbanizationId (Opcional) El UUID de la urbanización para filtrar.
   */
  getManzanos(urbanizationId?: string): Observable<PaginatedResponse<Manzano>> {
    let params = new HttpParams();
    if (urbanizationId) {
      params = params.append('urbanization_id', urbanizationId);
    }
    return this.http.get<PaginatedResponse<Manzano>>(this.apiUrl, { params });
  }

  /**
   * Obtiene un único manzano por su ID.
   * @param id El UUID del manzano.
   */
  getManzano(id: string): Observable<Manzano> {
    return this.http.get<Manzano>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crea un nuevo manzano.
   * @param data Datos parciales del manzano a crear.
   */
  crearManzano(data: Partial<Manzano>): Observable<Manzano> {
    return this.http.post<Manzano>(this.apiUrl, data);
  }

  /**
   * Actualiza un manzano existente.
   * @param id El UUID del manzano a actualizar.
   * @param data Datos parciales del manzano.
   */
  actualizarManzano(id: string, data: Partial<Manzano>): Observable<Manzano> {
    return this.http.put<Manzano>(`${this.apiUrl}/${id}`, data);
  }

  /**
   * Elimina un manzano.
   * @param id El UUID del manzano a eliminar.
   */
  eliminarManzano(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
