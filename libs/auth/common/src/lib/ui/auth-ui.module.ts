import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// ✅ Standalone components – import directly
import { LoginComponent } from './login/login.component';
import { RestoreComponent } from './restore/restore.component';
import { SignupComponent } from './signup/signup.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,

    // 👇 Standalone components go here instead of declarations
    LoginComponent,
    SignupComponent,
    RestoreComponent
  ],
  exports: [
    LoginComponent,
    SignupComponent,
    RestoreComponent
  ]
})
export class AuthUiModule {}
