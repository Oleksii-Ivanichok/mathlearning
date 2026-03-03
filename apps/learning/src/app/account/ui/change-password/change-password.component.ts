import { Component, effect, inject, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { PasswordMatcher, PasswordMatchesValidator, ProcessStatus } from '@sitedev/common/cdk';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [
    MatCardModule,
    ReactiveFormsModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
  providers: [PasswordMatcher, PasswordMatchesValidator]
})
export class ChangePasswordComponent {
  status = input.required<ProcessStatus>();
  changePassword = output<string>();

  private formBuilder = inject(FormBuilder);
  private passwordMatchesValidator = inject(PasswordMatchesValidator);
  public passwordMatcher = inject(PasswordMatcher);

  public isPasswordHidden = true;

  form = this.formBuilder.group({
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
    },
    { validators: [this.passwordMatchesValidator.validate.bind(this.passwordMatchesValidator)] }
  );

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
    const { password } = this.form.value;
    this.changePassword.emit(password as string);
  }
}
