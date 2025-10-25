import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lote } from '../models/lote.model';
import { PaginatedResponse } from '../../core/models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class LoteService {
  private apiUrl = 'http://localhost:8000/api/lotes';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene una lista paginada de lotes.
   * Opcionalmente puede filtrar por el ID del manzano.
   * @param manzanoId (Opcional) El UUID del manzano para filtrar los lotes.
   */
  getLotes(manzanoId?: string): Observable<PaginatedResponse<Lote>> {
    let params = new HttpParams();
    if (manzanoId) {
      params = params.append('block_id', manzanoId);
    }
    return this.http.get<PaginatedResponse<Lote>>(this.apiUrl, { params });
  }

  getLote(id: string): Observable<Lote> {
    return this.http.get<Lote>(`${this.apiUrl}/${id}`);
  }

  crearLote(data: Partial<Lote>): Observable<Lote> {
    return this.http.post<Lote>(this.apiUrl, data);
  }

  actualizarLote(id: string, data: Partial<Lote>): Observable<Lote> {
    return this.http.put<Lote>(`${this.apiUrl}/${id}`, data);
  }

  eliminarLote(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
