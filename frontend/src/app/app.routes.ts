// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AdminComponent } from './layouts/admin/admin.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Rutas públicas
  { path: 'login', component: LoginComponent, title: 'Iniciar Sesión' },
  { path: 'register', component: RegisterComponent, title: 'Registro de Usuario' },

  // Rutas Protegidas
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'urbanizaciones', pathMatch: 'full' }, // Redirige DENTRO de admin
      { path: 'urbanizaciones', loadChildren: () => import('./features/urbanizaciones/urbanizaciones.routes').then(m => m.URBANIZACIONES_ROUTES) },
      { path: 'manzanos', loadChildren: () => import('./features/manzanos/manzanos.routes').then(m => m.MANZANOS_ROUTES) },
      { path: 'lotes', loadChildren: () => import('./features/lotes/lotes.routes').then(m => m.LOTES_ROUTES) },
      { path: 'clientes', loadChildren: () => import('./features/clientes/clientes.routes').then(m => m.CLIENTES_ROUTES) },
      { path: 'usuarios', loadChildren: () => import('./features/usuarios/usuarios.routes').then(m => m.USUARIOS_ROUTES) },
      // Agrega aquí el resto de tus rutas hijas de admin
    ]
  },

  // Redirecciones por Defecto (Globales)
  { path: '', redirectTo: '/admin', pathMatch: 'full' }, // Intenta ir a admin por defecto
  { path: '**', redirectTo: '/login' } // Si no encuentra nada, va a login
];
