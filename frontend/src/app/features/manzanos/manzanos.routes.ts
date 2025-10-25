// src/app/features/manzanos/manzanos.routes.ts
import { Routes } from '@angular/router';
import { ManzanoListComponent } from './manzano-list/manzano-list.component';
import { ManzanoFormComponent } from './manzano-form/manzano-form.component';
import { LoteListComponent } from '../lotes/lote-list/lote-list.component';
export const MANZANOS_ROUTES: Routes = [
  // Esta ruta no la usaremos directamente, siempre se accederá a través de una urbanización
  // { path: '', component: ManzanoListComponent },

  {
    path: 'nuevo/:urbanizacionId', // ej: /manzanos/nuevo/uuid-de-la-urbanizacion
    component: ManzanoFormComponent,
    title: 'Nuevo Manzano'
  },
  {
    path: 'editar/:id', // ej: /manzanos/editar/uuid-del-manzano
    component: ManzanoFormComponent,
    title: 'Editar Manzano'
  },
  {
    path: ':manzanoId/lotes',
    component: LoteListComponent,
    title: 'Lotes del Manzano'
  }
];
