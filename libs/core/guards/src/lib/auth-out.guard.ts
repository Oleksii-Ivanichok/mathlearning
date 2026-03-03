import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, InitService } from '@sitedev/auth/core';
import { map } from 'rxjs';

export const isAuthenticatedOutGuard = (): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.token()) {
      return router.parseUrl('/');
    } else {
      const initService = inject(InitService);
      return initService.init().pipe(
        map((valid) =>
          valid ? router.parseUrl('/') : true
        )
      )
    }
  };
};
