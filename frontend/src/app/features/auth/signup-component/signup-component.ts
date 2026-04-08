import { Component, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { SignupService } from '../../../core/services/signup-service';
import { SignupInterface } from '../../../core/interfaces/signup-interface';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-signup-component',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup-component.html',
  styleUrls: ['./signup-component.css'],
})
export class SignupComponent {
  constructor(private auth: SignupService, private router: Router) {}

  isSubmitting = signal(false);
  submitError = signal('');
  submitSuccess = signal('');

  form = new FormGroup(
    {
      name: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(6)],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(6)],
      }),
      address: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(5)],
      }),
      age: new FormControl<number | null>(null, [Validators.required, Validators.min(13), Validators.max(120)]),
      role: new FormControl<'user' | 'admin'>('user', { nonNullable: true }),
    },
    { validators: passwordMatchValidator }
  );

  onSubmit() {
    this.submitError.set('');
    this.submitSuccess.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: SignupInterface = {
      name: this.form.controls.name.value.trim(),
      email: this.form.controls.email.value.trim().toLowerCase(),
      password: this.form.controls.password.value,
      address: this.form.controls.address.value.trim(),
      age: Number(this.form.controls.age.value),
      role: 'user',
    };

    this.isSubmitting.set(true);
    this.auth
      .signup(payload)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.submitSuccess.set('Account created successfully. Redirecting to login...');
          setTimeout(() => this.router.navigate(['/login']), 700);
        },
        error: (err) => {
          this.submitError.set(err?.error?.message || 'Signup failed. Please try again.');
        },
      });
  }
}
