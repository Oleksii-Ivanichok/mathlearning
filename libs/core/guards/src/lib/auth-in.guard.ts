import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, InitService } from '@sitedev/auth/core';
import { map } from 'rxjs';

export const isAuthenticatedInGuard = (): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.token()) {
      return true;
    } else {
      const initService = inject(InitService);
      return initService.init().pipe(
        map((valid) =>
          valid ? true : router.parseUrl('auth')
        )
      )
    }
  };
};
