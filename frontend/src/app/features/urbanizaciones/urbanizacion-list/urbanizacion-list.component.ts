import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

// 1. IMPORTA TUS MODELOS
import { Urbanizacion } from '../../../core/models/urbanizacion.model';
import { UrbanizacionService } from '../../../core/services/urbanizacion.service';
@Component({
  selector: 'app-urbanizacion-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TitleCasePipe],
  templateUrl: './urbanizacion-list.component.html',
  styleUrls: ['./urbanizacion-list.component.scss']
})
export class UrbanizacionListComponent implements OnInit {
  // 2. USA EL TIPADO FUERTE
  public todasLasUrbanizaciones: Urbanizacion[] = [];
  public urbanizacionesFiltradas: Urbanizacion[] = [];
  public isLoading: boolean = true;

  constructor(private urbanizacionService: UrbanizacionService) { }

  ngOnInit(): void {
    this.cargarUrbanizaciones();
  }

  cargarUrbanizaciones(): void {
    this.isLoading = true;
    // El servicio ya devuelve el tipo correcto, ¡aprovéchalo!
    this.urbanizacionService.getUrbanizaciones().subscribe({
      next: (response) => {
        this.todasLasUrbanizaciones = response.data;
        this.urbanizacionesFiltradas = response.data;
        this.isLoading = false;
        console.log('Datos recibidos con éxito:', this.todasLasUrbanizaciones);
      },
      error: (err) => {
        console.error('Error al cargar las urbanizaciones:', err);
        this.isLoading = false;
        Swal.fire('Error', 'Hubo un problema al cargar las urbanizaciones.', 'error');
      }
    });
  }

  filtrarUrbanizaciones(event: any): void {
    const textBusqueda = event.target.value.toLowerCase();
    if (!textBusqueda) {
      this.urbanizacionesFiltradas = this.todasLasUrbanizaciones;
    } else {
      this.urbanizacionesFiltradas = this.todasLasUrbanizaciones.filter(urb =>
        urb.name.toLowerCase().includes(textBusqueda) ||
        (urb.description && urb.description.toLowerCase().includes(textBusqueda))
      );
    }
  }

  eliminar(id: string): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esta acción!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, ¡eliminar!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.urbanizacionService.eliminarUrbanizacion(id).subscribe({
          next: () => {
            // 3. LA MEJOR SOLUCIÓN: Recargar los datos desde la fuente original.
            // Es la forma más segura de mantener la consistencia de los datos.
            this.cargarUrbanizaciones();

            Swal.fire(
              '¡Eliminado!',
              'La urbanización ha sido eliminada.',
              'success'
            );
          },
          error: (err) => {
            Swal.fire(
              'Error',
              'Hubo un problema al eliminar la urbanización.',
              'error'
            );
            console.error(err);
          }
        });
      }
    });
  }
}
