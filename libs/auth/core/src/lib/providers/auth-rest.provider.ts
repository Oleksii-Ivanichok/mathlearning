import { inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthProvider } from './auth.provider';
import { Registration, Credential, Token, Account } from '../models/auth.model';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';

export class AuthRestProvider implements AuthProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['account'];

  login(body: Credential): Observable<Token> {
    return this.httpClient.post<Token>(`${this.baseUrl}/authenticate`, body);
  }

  restore(body: { email: string }): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/restoreCredentials`, body);
  }

  signup(body: Credential): Observable<Registration> {
    return this.httpClient.post<Registration>(`${this.baseUrl}/`, body);
  }

  info(): Observable<Account> {
    return this.httpClient.get<Account>(`${this.baseUrl}/`);
  }

  isTokenValid(param: string): Observable<{ valid: boolean }> {
    return this.httpClient.get<{ valid: boolean }>(
      `${this.baseUrl}/tokenValid`,
      {
        params: new HttpParams().set('token', param)
      }
    );
  }

  isEmailAvailable(param: string): Observable<{ available: boolean }> {
    return this.httpClient.get<{ available: boolean }>(
      `${this.baseUrl}/emailAvailable`,
      {
        params: new HttpParams().set('email', param)
      }
    );
  }
}
