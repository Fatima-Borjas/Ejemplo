import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // 👈 IMPORTANTE
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router'; // 👈 Important




@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,// 👈 AQUÍ
    RouterModule // 👈 Agregar RouterModule
    
],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
honduras: any;

  constructor(private router: Router) {}

 login() {
  if (this.email && this.password) {
    // Guardar un "token" de prueba
    localStorage.setItem('token', '12345');
    this.router.navigate(['/home']);
  }
}

}
