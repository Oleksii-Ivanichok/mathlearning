import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField, MatInput } from '@angular/material/input';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { MatLabel } from '@angular/material/form-field';

@Component({
  standalone: true,
  selector: 'app-create-class-modal',
  imports: [
    CommonModule,
    MatInput,
    MatDialogContent,
    MatDialogTitle,
    MatDialogActions,
    MatButton,
    ReactiveFormsModule,
    MatFormField,
    MatDialogClose,
    MatLabel
  ],
  templateUrl: './create-class-modal.component.html',
  styleUrl: './create-class-modal.component.scss',
})
export class CreateClassModalComponent {
  public classForm: FormGroup = new FormGroup({
    className: new FormControl('', [Validators.required]),
  });
}
