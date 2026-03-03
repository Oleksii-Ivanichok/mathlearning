import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { Credential } from '@sitedev/auth/core';
import { NgLetDirective, ProcessStatus } from '@sitedev/common/cdk';
import { AuthUiModule } from './ui/auth-ui.module';
import { ProcessService, ProcessType } from './data-access/process.service';

@Component({
  selector: 'lib-auth',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    AuthUiModule,
    NgLetDirective
  ],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
  providers: [ProcessService]
})
export class AuthComponent {
  public processService = inject(ProcessService);

  readonly processStatus = ProcessStatus;
  public isRestoreMode = false;

  login(credentials: Credential) {
    (this.processService as ProcessService<Credential>)
      .process$.next({
      type: ProcessType.Login,
      value: credentials
      });
  }

  restore(email: { email: string }) {
    (this.processService as ProcessService<{ email: string }>)
      .process$.next({
      type: ProcessType.Restore,
      value: email
    });
  }

  signup(credentials: Credential) {
    (this.processService as ProcessService<Credential>)
      .process$.next({
      type: ProcessType.Signup,
      value: credentials
    });
  }
}
