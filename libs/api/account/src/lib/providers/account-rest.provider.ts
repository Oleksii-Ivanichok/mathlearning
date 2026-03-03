import { inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';
import { AccountProvider } from './account.provider';
import { Observable } from 'rxjs';
import { AccountPublic } from '../account.model';
import { Registration } from '@sitedev/auth/core';
import { Credential } from '@sitedev/auth/core';

export class AccountRestProvider implements AccountProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['account'];

  changePassword(newPassword: string, token: string): Observable<void> {
    return this.httpClient.post<void>(`${this.baseUrl}/changePassword`, {
      newPassword,
      token
    });
  }

  createAccount(credential: Credential): Observable<Registration> {
    return this.httpClient.post<Registration>(`${this.baseUrl}/`, credential);
  }

  deleteAccount(accountId: number): Observable<void> {
    return this.httpClient.delete<void>(
      `${this.baseUrl}/`,
      {
        params: new HttpParams().set('accountId', accountId)
      }
    );
  }

  publicInfo(accountIds: number[]): Observable<AccountPublic[]> {
    return this.httpClient.get<AccountPublic[]>(
      `${this.baseUrl}/getPublicInfo`,
      {
        params: new HttpParams().set('accountIds', accountIds.join(','))
      }
    );
  }
}
