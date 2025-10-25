import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ManzanoService } from '../../../core/services/manzano.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manzano-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './manzano-form.component.html',
})
export class ManzanoFormComponent implements OnInit {
  manzanoForm!: FormGroup;
  esModoEdicion = false;
  manzanoId?: string;
  urbanizacionId!: string; // El ID de la urbanización a la que pertenece
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    private manzanoService: ManzanoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.manzanoForm = this.fb.group({
      code: ['', [Validators.required, Validators.maxLength(255)]],
      urbanization_id: ['', Validators.required], // Este campo se llenará automáticamente
    });

    this.route.params.subscribe(params => {
      // Capturamos el ID del manzano (si estamos editando)
      if (params['id']) {
        this.esModoEdicion = true;
        this.manzanoId = params['id'];
        this.cargarDatosManzano();
      } else {
        // Capturamos el ID de la urbanización (si estamos creando)
        this.urbanizacionId = params['urbanizacionId'];
        this.manzanoForm.get('urbanization_id')?.setValue(this.urbanizacionId);
        this.isLoading = false;
      }
    });
  }

  cargarDatosManzano(): void {
    if (!this.manzanoId) return;

    this.manzanoService.getManzano(this.manzanoId).subscribe({
      next: (manzano) => {
        this.manzanoForm.patchValue(manzano);
        this.urbanizacionId = manzano.urbanization_id; // Guardamos el ID para la navegación
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        Swal.fire('Error', 'No se pudieron cargar los datos del manzano.', 'error');
      }
    });
  }

  onSubmit(): void {
    if (this.manzanoForm.invalid) {
      this.manzanoForm.markAllAsTouched();
      return;
    }

    Swal.fire({ title: 'Guardando...', text: 'Por favor, espera.', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    const datosFormulario = this.manzanoForm.value;

    const peticion = this.esModoEdicion
      ? this.manzanoService.actualizarManzano(this.manzanoId!, datosFormulario)
      : this.manzanoService.crearManzano(datosFormulario);

    peticion.subscribe({
      next: () => {
        Swal.fire('¡Éxito!', `El manzano ha sido ${this.esModoEdicion ? 'actualizado' : 'creado'}.`, 'success');
        // Navegamos de vuelta a la lista de manzanos de ESA urbanización
        this.router.navigate(['/urbanizaciones', this.urbanizacionId, 'manzanos']);
      },
      error: (err) => {
        Swal.fire('Error', 'Hubo un problema al guardar los datos.', 'error');
        console.error(err);
      }
    });
  }
}
