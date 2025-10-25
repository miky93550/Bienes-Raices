// src/app/layouts/admin/admin.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component'; // Importa el Header
// Importa tu Sidebar y Footer si los tienes como componentes separados

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent], // Añade HeaderComponent
  template: `
    <div class="wrapper">
      <app-header></app-header>
      <div class="content-wrapper">
        <router-outlet></router-outlet>
      </div>

      </div>
  `,
})
export class AdminComponent {}
