import { inject, Injectable } from '@angular/core';
import { catchError, EMPTY, switchMap } from 'rxjs';
import { AuthService, Credential } from '@sitedev/auth/core';
import { ProcessBase } from '@sitedev/common/cdk';

export enum ProcessType {
  Login = 'Login',
  Restore = 'Restore',
  Signup = 'Signup'
}

@Injectable()
export class ProcessService<V> extends ProcessBase<ProcessType, V> {
  private authService = inject(AuthService);

  processed$ = this.process$.pipe(
    switchMap(({ type, value }) => {
      switch (type) {
        case ProcessType.Login:
          return this.authService.login(value as Credential).pipe(
            catchError(this.handleError(ProcessType.Login))
          );
        case ProcessType.Restore:
          return this.authService.restore(value as { email: string }).pipe(
            catchError(this.handleError(ProcessType.Restore))
          );
        case ProcessType.Signup:
          return this.authService.signup(value as Credential).pipe(
            catchError(this.handleError(ProcessType.Signup))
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
