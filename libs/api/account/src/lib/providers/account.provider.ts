import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { AccountRestProvider } from './account-rest.provider';
import { AccountPublic } from '../account.model';
import { Registration } from '@sitedev/auth/core';
import { Credential } from '@sitedev/auth/core';

export interface AccountProvider {
  changePassword(password: string, token: string): Observable<void>;
  publicInfo(accountIds: number[]): Observable<AccountPublic[]>;
  deleteAccount(accountId: number): Observable<void>;
  createAccount(credential: Credential): Observable<Registration>;
}

export const ACCOUNT_PROVIDER = new InjectionToken<AccountProvider>(
  'AccountProvider',
  { factory: () => new AccountRestProvider() }
);
