import { Component, effect, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Credential } from '@sitedev/auth/core';
import { ProcessStatus } from '@sitedev/common/cdk';

@Component({
  selector: 'lib-auth-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  status = input.required<ProcessStatus>();
  login = output<Credential>();
  changeMode = output<void>();

  private formBuilder = inject(FormBuilder);
  public isPasswordHidden = true;

  form = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  get email() {
    return this.form.controls.email;
  }

  get password() {
    return this.form.controls.password;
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
    this.login.emit(this.form.value as Credential);
  }
}
