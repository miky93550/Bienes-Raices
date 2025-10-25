// src/app/features/urbanizaciones/urbanizaciones.routes.ts
import { Routes } from '@angular/router';
import { UrbanizacionListComponent } from './urbanizacion-list/urbanizacion-list.component';
import { UrbanizacionFormComponent } from './urbanizacion-form/urbanizacion-form.component';
// Importa el componente de la lista de manzanos
import { ManzanoListComponent } from '../manzanos/manzano-list/manzano-list.component';

export const URBANIZACIONES_ROUTES: Routes = [
  { path: '', component: UrbanizacionListComponent },
  { path: 'nuevo', component: UrbanizacionFormComponent },
  { path: 'editar/:id', component: UrbanizacionFormComponent },

  // ¡NUEVA RUTA! Muestra los manzanos de una urbanización
  // ej: /urbanizaciones/uuid-aqui/manzanos
  {
    path: ':urbanizacionId/manzanos',
    component: ManzanoListComponent,
    title: 'Manzanos del Proyecto'
  }
];
