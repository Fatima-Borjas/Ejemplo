import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  email: string = '';
  emailSent: boolean = false; // <--- estado para mostrar confirmación

  onSubmit() {
    console.log('Email enviado:', this.email);

    // Simular envío
    this.emailSent = true;

    // Ocultar mensaje después de 3 segundos
    setTimeout(() => {
      this.emailSent = false;
      this.email = ''; // limpiar input
    }, 3000);
  }
}
