import { Component, effect, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import {
  AVAILABILITY_SERVICE,
  IsAvailableValidator,
  PasswordMatcher,
  PasswordMatchesValidator,
  ProcessStatus
} from '@sitedev/common/cdk';
import { AuthService, Credential } from '@sitedev/auth/core';

@Component({
  selector: 'lib-auth-signup',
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
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
  providers: [
    PasswordMatcher,
    PasswordMatchesValidator,
    IsAvailableValidator,
    { provide: AVAILABILITY_SERVICE, useExisting: AuthService }
  ]
})
export class SignupComponent {
  status = input.required<ProcessStatus>();
  signup = output<Credential>();

  private formBuilder = inject(FormBuilder);
  private IsAvailableValidator = inject(IsAvailableValidator);
  private passwordMatchesValidator = inject(PasswordMatchesValidator);
  public passwordMatcher = inject(PasswordMatcher);

  public isPasswordHidden = true;

  form = this.formBuilder.group({
    email: [
      '',
      [Validators.required, Validators.email],
      this.IsAvailableValidator.validate.bind(this.IsAvailableValidator)
    ],
    fullName: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  }, {
    validators: [this.passwordMatchesValidator.validate.bind(this.passwordMatchesValidator)]
  });

  get email() {
    return this.form.controls.email;
  }

  get fullName() {
    return this.form.controls.fullName;
  }

  get password() {
    return this.form.controls.password;
  }

  get confirmPassword() {
    return this.form.controls.confirmPassword;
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

  onSubmit(): void {
    const { confirmPassword, ...credentials } = this.form.value;
    this.signup.emit(credentials as Credential);
  }
}
