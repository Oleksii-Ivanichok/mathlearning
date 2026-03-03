import { HttpErrorResponse, HttpInterceptorFn, HttpStatusCode } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '@sitedev/auth/core';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const environmentProvider = inject(ENVIRONMENT_PROVIDER);
  const authToken = authService.token();
  // const profileId = inject(AuthService).getItem('PROFILE-ID');
  const setHeaders: { [name: string]: string | string[] } = {};

  authToken && (setHeaders[environmentProvider.headers['token']] = authToken);
  // profileId && (setHeaders[environmentProvider.headers['profileId']] = profileId);

  return next(req.clone({ setHeaders })).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === HttpStatusCode.Unauthorized) {
        authService.logout();
      }
      return throwError(() => err);
    }),
  );
};
