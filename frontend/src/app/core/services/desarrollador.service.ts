import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DesarrolladorService {
  // La URL apunta al nuevo endpoint que creamos en Laravel
  private apiUrl = 'http://localhost:8000/api/desarrolladores';

  constructor(private http: HttpClient) { }


  getDesarrolladores(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  crearDesarrollador(desarrollador: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, desarrollador);
  }

  actualizarDesarrollador(id: number, desarrollador: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, desarrollador);
  }

  eliminarDesarrollador(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
