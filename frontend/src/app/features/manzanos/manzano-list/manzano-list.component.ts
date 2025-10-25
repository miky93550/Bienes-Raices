import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ManzanoService } from '../../../core/services/manzano.service';
import { Manzano } from '../../../core/models/manzano.model';
import Swal from 'sweetalert2';
import { UrbanizacionService } from '../../../core/services/urbanizacion.service'; // Necesitamos este servicio
import { Urbanizacion } from '../../../core/models/urbanizacion.model';

@Component({
  selector: 'app-manzano-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './manzano-list.component.html',
})
export class ManzanoListComponent implements OnInit {
  public manzanos: Manzano[] = [];
  public urbanizacion: Urbanizacion | null = null; // Para mostrar el nombre de la urbanización
  public isLoading = true;
  public urbanizacionId!: string;

  constructor(
    private manzanoService: ManzanoService,
    private urbanizacionService: UrbanizacionService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Capturamos el ID de la urbanización desde la URL
    this.route.params.subscribe(params => {
      this.urbanizacionId = params['urbanizacionId'];
      if (this.urbanizacionId) {
        this.cargarInfo();
      }
    });
  }

  cargarInfo(): void {
    this.isLoading = true;
    // 1. Cargamos los datos de la urbanización para mostrar su nombre
    this.urbanizacionService.getUrbanizacion(this.urbanizacionId).subscribe({
      next: (urbanizacionData) => {
        this.urbanizacion = urbanizacionData;

        // 2. Una vez tenemos la urbanización, cargamos sus manzanos
        this.manzanoService.getManzanos(this.urbanizacionId).subscribe({
          next: (response) => {
            // La API devuelve un objeto paginado, accedemos a `data`
            this.manzanos = response.data;
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error al cargar manzanos:', err);
            this.isLoading = false;
            Swal.fire('Error', 'No se pudieron cargar los manzanos.', 'error');
          }
        });
      },
      error: (err) => {
        console.error('Error al cargar la urbanización:', err);
        this.isLoading = false;
        Swal.fire('Error', 'No se pudo encontrar la urbanización especificada.', 'error');
      }
    });
  }

  eliminar(id: string): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "Se eliminará el manzano y todos los lotes asociados.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, ¡eliminar!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.manzanoService.eliminarManzano(id).subscribe({
          next: () => {
            this.cargarInfo(); // Recargamos la lista
            Swal.fire('¡Eliminado!', 'El manzano ha sido eliminado.', 'success');
          },
          error: (err) => {
            Swal.fire('Error', 'Hubo un problema al eliminar el manzano.', 'error');
            console.error(err);
          }
        });
      }
    });
  }
}
