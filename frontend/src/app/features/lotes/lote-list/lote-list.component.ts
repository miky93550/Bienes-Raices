import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LoteService } from '../../../core/services/lote.service';
import { ManzanoService } from '../../../core/services/manzano.service';
import { Lote } from '../../../core/models/lote.model';
import { Manzano } from '../../../core/models/manzano.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lote-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TitleCasePipe],
  templateUrl: './lote-list.component.html',
})
export class LoteListComponent implements OnInit {
  public lotes: Lote[] = [];
  public manzano: Manzano | null = null;
  public isLoading = true;
  public manzanoId!: string;

  constructor(
    private loteService: LoteService,
    private manzanoService: ManzanoService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.manzanoId = params['manzanoId'];
      if (this.manzanoId) {
        this.cargarInfo();
      }
    });
  }

  cargarInfo(): void {
    this.isLoading = true;
    this.manzanoService.getManzano(this.manzanoId).subscribe({
      next: (manzanoData) => {
        this.manzano = manzanoData;
        this.loteService.getLotes(this.manzanoId).subscribe({
          next: (response) => {
            this.lotes = response.data;
            this.isLoading = false;
          },
          error: (err) => this.handleError('No se pudieron cargar los lotes.', err)
        });
      },
      error: (err) => this.handleError('No se pudo encontrar el manzano especificado.', err)
    });
  }

  eliminar(id: string): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "Esta acción no se puede revertir.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, ¡eliminar!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.loteService.eliminarLote(id).subscribe({
          next: () => {
            this.cargarInfo();
            Swal.fire('¡Eliminado!', 'El lote ha sido eliminado.', 'success');
          },
          error: (err) => this.handleError('Hubo un problema al eliminar el lote.', err)
        });
      }
    });
  }

  private handleError(message: string, error: any): void {
    console.error(message, error);
    this.isLoading = false;
    Swal.fire('Error', message, 'error');
  }
}
