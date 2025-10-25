import { Routes } from '@angular/router';
import { ClienteListComponent } from './cliente-list/cliente-list.component';
import { ClienteFormComponent } from './cliente-form/cliente-form.component';

export const CLIENTES_ROUTES: Routes = [
  {
    path: '', //  /clientes
    component: ClienteListComponent,
    title: 'Lista de Clientes'
  },
  {
    path: 'nuevo', // /clientes/nuevo
    component: ClienteFormComponent,
    title: 'Nuevo Cliente'
  },
  {
    path: 'editar/:id', // /clientes/editar/uuid-aqui
    component: ClienteFormComponent,
    title: 'Editar Cliente'
  }
];
