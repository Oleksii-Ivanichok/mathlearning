import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangePasswordComponent } from '../../../../learning/src/app/account/ui/change-password/change-password.component';
import { ProcessService, ProcessType } from '../../../../learning/src/app/account/data-access/process.service';
import { NgLetDirective, ProcessStatus } from '@sitedev/common/cdk';
import { DeleteAccountComponent } from '../../../../learning/src/app/account/ui/delete-account/delete-account.component';
import { ProfileService } from '@sitedev/api/profile';
import { LabelValueComponent } from 'learning/app/components/label-value/label-value.component';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [
    CommonModule,
    NgLetDirective,
    ChangePasswordComponent,
    DeleteAccountComponent,
    LabelValueComponent,
  ],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss',
  providers: [ProcessService],
})
export class AccountComponent {
  public processService = inject(ProcessService);
  public profileService = inject(ProfileService);

  myProfile$ = this.profileService.me();
  readonly processStatus = ProcessStatus;

  changePassword(password: string) {
    (this.processService as ProcessService<string>).process$.next({
      type: ProcessType.ChangePassword,
      value: password,
    });
  }

  deleteAccount() {
    (this.processService as ProcessService<undefined>).process$.next({
      type: ProcessType.Delete,
    });
  }
}
