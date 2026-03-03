import { AuthProvider } from './auth.provider';
import { Observable, of } from 'rxjs';
import { Account, Registration, Token } from '../models/auth.model';
import { mockAccount, mockRegistration, mockToken } from './auth.mock';

export class AuthMockProvider implements AuthProvider {
  login(): Observable<Token>{
    return of(mockToken);
  }

  restore(): Observable<void> {
    return of();
  }

  signup(): Observable<Registration> {
    return of(mockRegistration);
  }

  info(): Observable<Account> {
    return of(mockAccount)
  }

  isTokenValid(): Observable<{ valid: boolean }> {
    return of({ valid: true });
  }

  isEmailAvailable(): Observable<{ available: boolean }> {
    return of({ available: true });
  }
}

