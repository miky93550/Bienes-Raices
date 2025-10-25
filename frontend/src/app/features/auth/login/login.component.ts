import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  // URL de tu backend para el redirect de Google
  googleAuthUrl = 'http://localhost:8000/api/auth/google/redirect';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    Swal.fire({
      title: 'Ingresando...',
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });

    this.authService.login(this.loginForm.value).subscribe({
      next: (user) => {
        Swal.close();
        this.isLoading = false;

      Swal.fire('Éxito', `Bienvenido, ${user.name}`, 'success');
        if (this.authService.hasRole('Gerente')) {
              this.router.navigate(['/admin/dashboard']);
          } else {
              this.router.navigate(['/']); // O a donde vayan los vendedores
        }
      },
      error: (err) => {
        this.isLoading = false;
        const errorMessage = this.getErrorMessage(err);
        Swal.fire('Error', errorMessage, 'error');
      }
    });
  }

  private getErrorMessage(error: any): string {
    if (error.error?.errors?.email?.[0]) {
      return error.error.errors.email[0];
    }

    if (error.error?.message) {
      return error.error.message;
    }

    if (error.status === 422) {
      return 'Credenciales inválidas. Verifique sus datos.';
    }

    if (error.status === 419) {
      return 'Error de seguridad. Por favor, recargue la página e intente nuevamente.';
    }

    if (error.status === 500) {
      return 'Error del servidor. Por favor, intente más tarde.';
    }

    return 'Error en la autenticación. Verifique sus datos.';
  }

  // ✅ MÉTODO PARA LOGIN CON GOOGLE (si lo necesitas)
  loginWithGoogle(): void {
    window.location.href = this.googleAuthUrl;
  }
}
