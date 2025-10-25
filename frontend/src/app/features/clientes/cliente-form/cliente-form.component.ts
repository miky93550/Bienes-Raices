import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../../core/services/cliente.service';
import { Cliente } from '../../../core/models/cliente.model'; // <-- Asumiendo que creaste este modelo en 'core/models'
import { PaginatedResponse } from '../../../core/models/pagination.model'; // <-- Necesitarás estoimport Swal from 'sweetalert2';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './cliente-form.component.html',
})
export class ClienteFormComponent implements OnInit {
  clienteForm!: FormGroup;
  esModoEdicion = false;
  clienteId?: string;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.clienteForm = this.fb.group({
      name: ['', Validators.required],
      document_type: [null],
      document_number: [null],
      phone: [null],
      email: [null, Validators.email],
      address: [null],
      notes: [null],
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.esModoEdicion = true;
        this.clienteId = params['id'];
        this.cargarDatosCliente();
      }
    });
  }

  cargarDatosCliente(): void {
    if (!this.clienteId) return;
    this.isLoading = true;
    this.clienteService.getCliente(this.clienteId).subscribe({
      next: (cliente) => {
        this.clienteForm.patchValue(cliente);
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        Swal.fire('Error', 'No se pudieron cargar los datos del cliente.', 'error');
      },
    });
  }

  onSubmit(): void {
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }

    Swal.fire({ title: 'Guardando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    const datosFormulario = this.clienteForm.value;
    const peticion = this.esModoEdicion
      ? this.clienteService.actualizarCliente(this.clienteId!, datosFormulario)
      : this.clienteService.crearCliente(datosFormulario);

    peticion.subscribe({
      next: () => {
        Swal.fire('¡Éxito!', `El cliente ha sido ${this.esModoEdicion ? 'actualizado' : 'creado'}.`, 'success');
        this.router.navigate(['/clientes']);
      },
      error: (err) => {
        Swal.fire('Error', 'Hubo un problema al guardar los datos.', 'error');
        console.error(err);
      },
    });
  }
}
