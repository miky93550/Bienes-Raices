import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../../core/services/cliente.service';
import { Cliente } from '../../../core/models/cliente.model'; // <-- Asumiendo que creaste este modelo en 'core/models'
import { PaginatedResponse } from '../../../core/models/pagination.model'; // <-- Necesitarás estoimport Swal from 'sweetalert2';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cliente-list.component.html',
})
export class ClienteListComponent implements OnInit {
  public todosLosClientes: Cliente[] = [];
  public clientesFiltrados: Cliente[] = [];
  public isLoading = true;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.isLoading = true;
    this.clienteService.getClientes().subscribe({
      next: (response) => {
        this.todosLosClientes = response.data;
        this.clientesFiltrados = response.data;
        this.isLoading = false;
      },
      error: (err) => this.handleError('No se pudieron cargar los clientes.', err),
    });
  }

  filtrarClientes(event: any): void {
    const texto = (event.target.value || '').toLowerCase();
    if (!texto) {
      this.clientesFiltrados = this.todosLosClientes;
    } else {
      this.clientesFiltrados = this.todosLosClientes.filter(
        (cliente) =>
          cliente.name.toLowerCase().includes(texto) ||
          cliente.document_number?.toLowerCase().includes(texto) ||
          cliente.email?.toLowerCase().includes(texto)
      );
    }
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
        this.clienteService.eliminarCliente(id).subscribe({
          next: () => {
            this.cargarClientes(); // Recargamos para asegurar consistencia
            Swal.fire('¡Eliminado!', 'El cliente ha sido eliminado.', 'success');
          },
          error: (err) => this.handleError('Hubo un problema al eliminar el cliente.', err),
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
