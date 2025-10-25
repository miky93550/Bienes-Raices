import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { RoleService } from '../../../core/services/role.service'; // ¡Servicio necesario!
import { Role } from '../../../core/models/user.model'; // Usamos la interfaz de Role
import Swal from 'sweetalert2';

// Validador personalizado
export function passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const passwordConfirmation = control.get('password_confirmation');
  return password && passwordConfirmation && password.value !== passwordConfirmation.value
    ? { passwordsMismatch: true }
    : null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  roles: Role[] = []; // Array para guardar los roles del <select>
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private roleService: RoleService, // Inyectamos RoleService
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      // 1. Campos de Persona
      nombre_completo: ['', Validators.required],
      ci: ['', Validators.required],
      telefono: ['', Validators.required],

      // 2. Campos de User (Login)
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required],

      // 3. Campos de Empleado
      usuario: ['', Validators.required],
      role_id: [null, Validators.required] // El ID del rol

    }, { validators: passwordsMatchValidator });
  }

  ngOnInit(): void {
    // Al cargar, obtenemos los roles de la API para llenar el <select>
    this.isLoading = true;
    this.roleService.getRoles().subscribe({ // Asumiendo que RoleService tiene getRoles()
      next: (roles) => {
        this.roles = roles;
        this.isLoading = false;
      },
      error: (err) => {
        Swal.fire('Error', 'No se pudieron cargar los roles.', 'error');
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    Swal.fire({ title: 'Registrando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    // ¡Llamamos al AuthService con el formulario completo!
    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        Swal.close();
        // (Si el registro es público, loguea al usuario)
        // Si solo lo hacen Gerentes, redirige a la lista de usuarios.
        this.router.navigate(['/admin/usuarios']);
      },
      error: (err) => {
        // Manejador de errores "PRO"
        const errors = err.error?.errors;
        let errorMessage = 'Ocurrió un error.';

        if (errors) {
            if (errors.email) errorMessage = errors.email[0];
            else if (errors.ci) errorMessage = errors.ci[0];
            else if (errors.usuario) errorMessage = errors.usuario[0];
            else if (errors.password) errorMessage = errors.password[0];
        } else if (err.error?.message) {
            errorMessage = err.error.message;
        }

        Swal.fire('Error', errorMessage, 'error');
      }
    });
  }
}
