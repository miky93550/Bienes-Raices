import { Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';

export const USUARIOS_ROUTES: Routes = [
  {
    path: '',
    component: UserListComponent,
    title: 'Gestión de Usuarios'
  }
];
