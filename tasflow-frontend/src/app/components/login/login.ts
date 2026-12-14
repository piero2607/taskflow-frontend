import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../servicios/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email = '';
  password = '';
  showPassword = false;
  remember = false;

  errors: { email?: string; password?: string } = {};
  mensaje = '';
  cargando = false;
  loginExitoso = false;

  constructor(private authService: AuthService) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  hacerLogin() {
    this.errors = {};
    this.mensaje = '';
    this.loginExitoso = false;

    if (!this.email) {
      this.errors.email = 'Introduce tu correo electrónico.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      this.errors.email = 'Introduce un correo válido.';
    }

    if (!this.password) {
      this.errors.password = 'Introduce tu contraseña.';
    }

    if (Object.keys(this.errors).length > 0) return;

    this.cargando = true;
    this.mensaje = 'Conectando...';

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (respuesta: any) => {
        this.cargando = false;
        this.loginExitoso = true;
        this.mensaje = '¡Login exitoso! Token guardado.';
        localStorage.setItem('token', respuesta.token);
        if (this.remember) {
          localStorage.setItem('email', this.email);
        }
      },
      error: () => {
        this.cargando = false;
        this.loginExitoso = false;
        this.mensaje = 'Error: Credenciales incorrectas o servidor apagado.';
      }
    });
  }
}