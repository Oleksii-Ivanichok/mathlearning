import { InjectionToken } from '@angular/core';
import { EnvironmentProvider } from './environment.model';
import { environment } from './environments/environment';

export const ENVIRONMENT_PROVIDER = new InjectionToken<EnvironmentProvider>(
  'EnvironmentProvider',
  {
    providedIn: 'root',
    factory: () => environment
  }
);
