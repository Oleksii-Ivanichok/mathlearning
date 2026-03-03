import { Component, inject, input, output } from '@angular/core';
import { ProcessStatus } from '@sitedev/common/cdk';
import { MatCardModule } from '@angular/material/card';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-delete-account',
  standalone: true,
  imports: [
    MatCardModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './delete-account.component.html',
  styleUrl: './delete-account.component.scss'
})
export class DeleteAccountComponent {
  status = input.required<ProcessStatus>();
  deleteAccount = output<void>();

  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    confirm: ['', [Validators.requiredTrue]]
  })

  onSubmit(): void {
    this.deleteAccount.emit();
  }
}
