import { Observable } from 'rxjs';
import { Registration, Credential, Token, Account } from '../models/auth.model';
import { InjectionToken } from '@angular/core';
import { AuthRestProvider } from './auth-rest.provider';

export interface AuthProvider {
  login(body: Credential): Observable<Token>;
  restore(body: { email: string }): Observable<void>;
  signup(body: Credential): Observable<Registration>;
  info(): Observable<Account>;
  isTokenValid(param: string): Observable<{ valid: boolean }>;
  isEmailAvailable(param: string): Observable<{ available: boolean }>;
}

export const AUTH_PROVIDER = new InjectionToken<AuthProvider>(
  'AuthProvider',
  { factory: () => new AuthRestProvider() }
);
