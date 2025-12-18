import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AuthService } from '../auth.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatProgressSpinnerModule
  ]
})
export class LoginComponent {

  auth = inject(AuthService);
  router = inject(Router);

  user = { email: '', password: '' };
  loginValid = true;
  loading = false;

  login() {
    this.loading = true;
    this.auth.login(this.user).subscribe({
      next: () => {
        this.loading = false;
        this.loginValid = true;
        localStorage.setItem('loggedInUser', this.user.email);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.loading = false;
        this.loginValid = false;
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

}
