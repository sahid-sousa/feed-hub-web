import {Component} from '@angular/core';
import {AuthService} from '../services/auth.service';
import {FormControl, FormGroup, Validators} from '@angular/forms'
import {Router} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  fieldsForm: FormGroup;

  constructor(
    private router: Router,
    private authService: AuthService,
    private _snackBar: MatSnackBar,
  ) {
    this.fieldsForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
    })
  }

  logar(): void {
    this.fieldsForm.markAllAsTouched();
    if (this.fieldsForm.valid) {
      const usernameLoginForm = this.fieldsForm.get('username')?.value;
      const passwordLoginForm = this.fieldsForm.get('password')?.value;

      this.authService.login(usernameLoginForm, passwordLoginForm).subscribe({
        next: (result) => {
          this.authService.saveAuthUser(JSON.stringify(result));
          this.router.navigate(['/pages']).then();
        },
        error: (err) => {
          this.openSnackBar(err.error.message, 'Close')
        }
      });
    }
  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      duration: 2000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  isCampoInvalido(fieldName: string) : boolean {
    const campo = this.fieldsForm.get(fieldName);
    return campo?.invalid && campo?.touched && campo?.errors?.['required'];
  }
}
