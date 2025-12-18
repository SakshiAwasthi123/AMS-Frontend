import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  registerForm!: FormGroup;
  isLoading = false;
  http: any;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit() {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['', Validators.required]
    });
  }

  
  get username() { return this.registerForm.get('username'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }
  get role() { return this.registerForm.get('role'); }

  submitForm() {
  if (this.registerForm.invalid) {
    this.registerForm.markAllAsTouched();
    return;
  }

  this.isLoading = true;

  const payload = this.registerForm.value;

  this.http.post(
    'http://localhost:9096/v1/user/register',
    payload
  ).subscribe({
    next: (res: any) => {
      console.log('Register success:', res);
      this.isLoading = false;
      alert('User Registered Successfully!');
      this.router.navigate(['/login']);
    },
    error: (err: { error: { message: any; }; }) => {
      console.error('Register error:', err);
      this.isLoading = false;
      alert(err?.error?.message || 'Registration failed');
    }
  });
}

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
