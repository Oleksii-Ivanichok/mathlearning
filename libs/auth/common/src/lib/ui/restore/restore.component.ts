import { Component, effect, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { ProcessStatus } from '@sitedev/common/cdk';

@Component({
  selector: 'lib-auth-restore',
  standalone: true,
  templateUrl: './restore.component.html',
  styleUrls: ['./restore.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ]
})
export class RestoreComponent {
  status = input.required<ProcessStatus>();
  restore = output<{ email: string }>();
  changeMode = output<void>();

  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]]
  });

  get email() {
    return this.form.controls.email;
  }

  constructor() {
    effect(() => {
      switch (this.status()) {
        case ProcessStatus.Processing:
          this.form.disable();
          break;
        default:
          this.form.enable();
      }
    });
  }

  onRestore(): void {
    this.changeMode.emit();
  }

  onSubmit(): void {
    this.restore.emit(this.form.value as { email: string });
  }
}
