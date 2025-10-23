import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ValidationErrors, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import {RegisterService} from '../services/register.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'] // ✅ Corrigido (era styleUrl)
})
export class RegisterComponent {
  fieldsForm: FormGroup;

  constructor(
    private router: Router,
    private registerService: RegisterService,
    private _snackBar: MatSnackBar
  ) {
    this.fieldsForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
      rpassword: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email])
    }, { validators: this.passwordMatchValidator });
  }

  private passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const rpassword = control.get('rpassword')?.value;
    return password && rpassword && password !== rpassword ? { mismatch: true } : null;
  }

  register() {

    this.fieldsForm.markAllAsTouched();

    if (this.fieldsForm.invalid) {
      this.openSnackBar('Fill in all fields correctly!', 'Close');
      return;
    }

    if (this.fieldsForm.valid) {
      const nameRegisterForm = this.fieldsForm.get('name')?.value;
      const usernameRegisterForm = this.fieldsForm.get('username')?.value;
      const passwordRegisterForm = this.fieldsForm.get('password')?.value;
      const emailRegisterForm = this.fieldsForm.get('email')?.value;

      this.registerService.register(
        nameRegisterForm,
        usernameRegisterForm,
        passwordRegisterForm,
        emailRegisterForm
      ).subscribe({
        next: () => {
          this.openSnackBar('Registration completed successfully!', 'Close');
          this.router.navigate(['/login']).then();
        },
        error: (err) => {
          this.openSnackBar(err.error.message, 'Close')
        }
      })
    }
  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      duration: 2000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  isInvalidField(fieldName: string): boolean {
    const campo = this.fieldsForm.get(fieldName);
    return !!(campo && campo.invalid && campo.touched && campo.errors?.['required']);
  }

  isDifferentPassword(): boolean {
    return this.fieldsForm.errors?.['mismatch'] &&  this.fieldsForm.get('rpassword')?.touched;
  }
}
