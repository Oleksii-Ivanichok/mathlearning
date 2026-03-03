import { inject, Injectable } from '@angular/core';
import { catchError, EMPTY, switchMap } from 'rxjs';
import { ProcessBase } from '@sitedev/common/cdk';
import { AccountService } from '@sitedev/api/account';

export enum ProcessType {
  ChangePassword = 'ChangePassword',
  Delete = 'Delete',
}

@Injectable()
export class ProcessService<V> extends ProcessBase<ProcessType, V> {
  private accountService = inject(AccountService);

  processed$ = this.process$.pipe(
    switchMap(({ type, value }) => {
      switch (type) {
        case ProcessType.ChangePassword:
          return this.accountService.changePassword(value as string).pipe(
            catchError(this.handleError(ProcessType.ChangePassword))
          );
        case ProcessType.Delete:
          return this.accountService.deleteAccount().pipe(
            catchError(this.handleError(ProcessType.Delete))
          );
        default:
          return EMPTY;
      }
    })
  );

  constructor() {
    super();
    this.init();
  }
}
