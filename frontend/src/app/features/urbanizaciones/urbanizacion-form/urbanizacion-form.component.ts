import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// El servicio de urbanización ahora es local
import { UrbanizacionService } from '../../../core/services/urbanizacion.service';
// El servicio de desarrollador viene del core
import { DesarrolladorService } from '../../../core/services/desarrollador.service';
// Los modelos también vienen de sus nuevas ubicaciones
import { Desarrollador } from '../../../core/models/desarrollador.model';
import { Urbanizacion } from '../../../core/models/urbanizacion.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-urbanizacion-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './urbanizacion-form.component.html'
})
export class UrbanizacionFormComponent implements OnInit {

  urbanizacionForm!: FormGroup;
  esModoEdicion = false;
  urbanizacionId?: string;
  isLoading = true;
  desarrolladores: Desarrollador[] = []; // ¡Ahora es un array de Desarrollador!

  constructor(
    private fb: FormBuilder,
    private urbanizacionService: UrbanizacionService,
    private desarrolladorService: DesarrolladorService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.urbanizacionForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      developer_id: [null, Validators.required],
      description: ['', Validators.required],
      status: ['available', Validators.required],
      main_image_url: ['']
    });

    this.cargarDesarrolladores();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.esModoEdicion = true;
        this.urbanizacionId = params['id'];
        this.cargarDatosUrbanizacion();
      } else {
        this.isLoading = false; // En modo 'nuevo', no hay nada que cargar
      }
    });
  }

  cargarDesarrolladores(): void {
    this.desarrolladorService.getDesarrolladores().subscribe((respuesta: Desarrollador[]) => {
      // La API de desarrolladores devuelve un array simple, así que lo asignamos directamente.
      this.desarrolladores = respuesta;
    });
  }

  cargarDatosUrbanizacion(): void {
    if (!this.urbanizacionId) return;

    this.urbanizacionService.getUrbanizacion(this.urbanizacionId).subscribe((datos: Urbanizacion) => {
      this.urbanizacionForm.patchValue(datos);
      this.isLoading = false;
    });
  }

  onSubmit(): void {
    if (this.urbanizacionForm.invalid) {
      this.urbanizacionForm.markAllAsTouched();
      return;
    }

    Swal.fire({ title: 'Guardando...', text: 'Por favor, espera.', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    const datosFormulario: Partial<Urbanizacion> = this.urbanizacionForm.value;

    const peticion = this.esModoEdicion
      ? this.urbanizacionService.actualizarUrbanizacion(this.urbanizacionId!, datosFormulario)
      : this.urbanizacionService.crearUrbanizacion(datosFormulario);

    peticion.subscribe({
      next: () => {
        Swal.fire('¡Éxito!', `El proyecto ha sido ${this.esModoEdicion ? 'actualizado' : 'creado'} correctamente.`, 'success');
        this.router.navigate(['/urbanizaciones']);
      },
      error: (err) => {
        Swal.fire('Error', 'Hubo un problema al guardar los datos.', 'error');
        console.error(err);
      }
    });
  }
}
