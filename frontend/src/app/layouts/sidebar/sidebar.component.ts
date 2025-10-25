import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Para usar routerLink

@Component({
  selector: 'app-sidebar',
  standalone: true, // Añade esta línea
  imports: [RouterModule], // Añade RouterModule aquí
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent { }
