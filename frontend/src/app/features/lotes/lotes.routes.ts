import { Routes } from '@angular/router';
import { LoteFormComponent } from './lote-form/lote-form.component';
import { LoteListComponent } from './lote-list/lote-list.component';

export const LOTES_ROUTES: Routes = [
  {
    path: 'nuevo/:manzanoId', // ej: /lotes/nuevo/uuid-del-manzano
    component: LoteFormComponent,
    title: 'Nuevo Lote'
  },
  {
    path: 'editar/:id', // ej: /lotes/editar/uuid-del-lote
    component: LoteFormComponent,
    title: 'Editar Lote'
  }
];
