import { Component } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {FeedbacksService} from '../../services/feedbacks.service';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent {
  createForm: FormGroup;

  constructor(
    private feedbacksService: FeedbacksService,
    private _snackBar: MatSnackBar
  ) {
    this.createForm = new FormGroup({
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      category: new FormControl('', [Validators.required]),
    })
  }

  create() {
    this.createForm.markAllAsTouched()
    if (this.createForm.valid) {
      const titleFeedback = this.createForm.get('title')?.value;
      const descriptionFeedback = this.createForm.get('description')?.value;
      const categoryFeedback = this.createForm.get('category')?.value;

      this.feedbacksService.create(titleFeedback, descriptionFeedback, categoryFeedback).subscribe({
        next: () => {
          this.openSnackBar('Feedback successfully registered!', 'Close');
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
    const campo = this.createForm.get(fieldName);
    return !!(campo && campo.invalid && campo.touched && campo.errors?.['required']);
  }

}
