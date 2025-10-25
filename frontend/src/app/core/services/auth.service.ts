import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { switchMap, tap, catchError, map } from 'rxjs/operators';
import { User } from '../models/user.model';
import { Router } from '@angular/router';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8000'; // URL base de Sanctum
  private apiBaseUrl = `${this.apiUrl}/api`; // URL de la API

  // BehaviorSubject para el estado
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  // Observable para saber si estamos listos (CSRF cargado, usuario verificado)
  private isInitializedSubject = new BehaviorSubject<boolean>(false);
  public isInitialized$ = this.isInitializedSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.initializeApp();
  }

  // --- LÓGICA DE INICIALIZACIÓN ---

  /**
   * 1. Obtiene el CSRF.
   * 2. Intenta cargar al usuario (si ya hay una sesión activa).
   * 3. Marca la app como "lista".
   */
  private initializeApp(): void {
    this.getCsrfCookie().pipe(
      switchMap(() => this.fetchUser()),
      catchError(() => {
        this.userSubject.next(null); // No hay sesión, no es un error
        return of(null);
      })
    ).subscribe(() => {
      this.isInitializedSubject.next(true); // ¡Listos!
    });
  }

  private getCsrfCookie(): Observable<any> {
    return this.http.get(`${this.apiUrl}/sanctum/csrf-cookie`, { withCredentials: true });
  }

  /**
   * Obtiene el usuario de /api/user y lo guarda en el Subject
   */
  private fetchUser(): Observable<User> {
    return this.http.get<User>(`${this.apiBaseUrl}/user`, { withCredentials: true }).pipe(
      tap(user => {
        if (user) {
          this.userSubject.next(user);
        } else {
          this.userSubject.next(null);
        }
      })
    );
  }

  // --- MÉTODOS PÚBLICOS DE AUTENTICACIÓN ---

  /**
   * Login: Llama a /api/login y usa el 'user' de la respuesta.
   */
  login(credentials: { email: string, password: string }): Observable<User> {
    // Ya obtuvimos la cookie CSRF durante initializeApp.
    // Si quieres seguridad extra, puedes llamarlo de nuevo, pero usualmente no es necesario.
    // return this.getCsrfCookie().pipe(
    //    switchMap(() => this.http.post<any>(`${this.apiBaseUrl}/login`, credentials)),

    // Llamada POST directa, confiando en la obtención inicial del CSRF
    return this.http.post<any>(`${this.apiBaseUrl}/login`, credentials, { withCredentials: true }).pipe(
      tap((response: any) => {
        if (!response || !response.user) {
           throw new Error('Respuesta de login inválida desde la API.');
        }
        this.userSubject.next(response.user);
      }),
      map(response => response.user),
      catchError(err => {
         console.error("Error en login:", err);
         // Podrías querer un manejo de errores más específico aquí basado en err.status
         throw new Error('Email o contraseña incorrectos, o error de conexión.');
      })
    );
  }

  /**
   * Registro: Llama a la ruta /api/empleados
   * @param data El formulario completo de Empleado (Persona, User, Empleado)
   */
  register(data: any): Observable<any> {
    // ¡La ruta correcta!
    return this.http.post<any>(`${this.apiBaseUrl}/empleados`, data);
  }

  /**
   * Logout
   */
  logout(): void {
    this.http.post(`${this.apiBaseUrl}/logout`, {}, { withCredentials: true }).pipe(
      // Siempre deslogueamos el frontend, incluso si falla la API (ej. sin conexión)
      catchError(() => of(null))
    ).subscribe(() => {
      this.userSubject.next(null);
      this.router.navigate(['/login']);
    });
  }

  // --- UTILIDADES ---

  public get currentUserValue(): User | null {
    return this.userSubject.value;
  }

  public isLoggedIn(): boolean {
    return !!this.userSubject.value;
  }

  /**
   * Verifica si el usuario tiene un rol específico.
   * La forma "PRO" de verificar permisos.
   */
  public hasRole(roleName: string | string[]): boolean {
    const user = this.currentUserValue;
    if (!user || !user.roles) return false;
    const roles = Array.isArray(roleName) ? roleName : [roleName];
    return user.roles.some(role => roles.includes(role.name));
  }
}
