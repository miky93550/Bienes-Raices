import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LoteService } from '../../../core/services/lote.service';
import { ManzanoService } from '../../../core/services/manzano.service'; // Necesario para obtener el ID de la urbanización
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lote-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './lote-form.component.html',
})
export class LoteFormComponent implements OnInit {
  loteForm!: FormGroup;
  esModoEdicion = false;
  loteId?: string;
  manzanoId!: string;
  urbanizacionId!: string; // Necesario para la navegación "Cancelar"
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    private loteService: LoteService,
    private manzanoService: ManzanoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loteForm = this.fb.group({
      lot_number: ['', Validators.required],
      area_m2: [0, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0)]],
      price_base: [0, [Validators.required, Validators.min(0)]],
      status: ['available', Validators.required],
      block_id: ['', Validators.required],
      urbanization_id: ['', Validators.required],
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.esModoEdicion = true;
        this.loteId = params['id'];
        this.cargarDatosLote();
      } else {
        this.manzanoId = params['manzanoId'];
        this.loteForm.patchValue({ block_id: this.manzanoId });
        this.cargarInfoManzano(this.manzanoId);
      }
    });
  }

  cargarInfoManzano(manzanoId: string): void {
    this.manzanoService.getManzano(manzanoId).subscribe(manzano => {
      this.urbanizacionId = manzano.urbanization_id;
      this.loteForm.patchValue({ urbanization_id: this.urbanizacionId });
      this.isLoading = false;
    });
  }

  cargarDatosLote(): void {
    if (!this.loteId) return;
    this.loteService.getLote(this.loteId).subscribe(lote => {
      this.loteForm.patchValue(lote);
      this.manzanoId = lote.block_id;
      this.urbanizacionId = lote.urbanization_id;
      this.isLoading = false;
    });
  }

  onSubmit(): void {
    if (this.loteForm.invalid) {
      this.loteForm.markAllAsTouched();
      return;
    }

    Swal.fire({ title: 'Guardando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    const datosFormulario = this.loteForm.value;
    const peticion = this.esModoEdicion
      ? this.loteService.actualizarLote(this.loteId!, datosFormulario)
      : this.loteService.crearLote(datosFormulario);

    peticion.subscribe({
      next: () => {
        Swal.fire('¡Éxito!', `El lote ha sido ${this.esModoEdicion ? 'actualizado' : 'creado'}.`, 'success');
        this.router.navigate(['/manzanos', this.manzanoId, 'lotes']);
      },
      error: (err) => {
        Swal.fire('Error', 'Hubo un problema al guardar los datos.', 'error');
        console.error(err);
      }
    });
  }
}
