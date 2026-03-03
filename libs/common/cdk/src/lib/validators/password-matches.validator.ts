import { Injectable } from '@angular/core';
import { AbstractControl, FormGroupDirective, NgForm, ValidationErrors, Validator } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';

@Injectable()
export class PasswordMatchesValidator implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMatch: true };
  }
}

@Injectable()
export class PasswordMatcher implements ErrorStateMatcher {
  isErrorState(control: AbstractControl | null, form: FormGroupDirective | NgForm | null): boolean {
    return !!(
      control
      && (control.invalid || form?.hasError('passwordMatch'))
      && (control.dirty || control.touched)
    );
  }
}
