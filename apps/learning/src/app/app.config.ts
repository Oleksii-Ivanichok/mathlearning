import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from '@sitedev/core/interceptors';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MathjaxModule } from 'mathjax-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    provideAnimationsAsync(),
    importProvidersFrom(MathjaxModule.forRoot())
    // {provide: TitleStrategy, useClass: TitleService}
  ],
};
