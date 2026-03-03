import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ACCOUNT_PROVIDER } from './providers/account.provider';
import { AuthService, Credential, Registration } from '@sitedev/auth/core';
import { AccountPublic } from './account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private accountProvider = inject(ACCOUNT_PROVIDER);
  private authService = inject(AuthService);

  public changePassword(password: string): Observable<void> {
    return this.accountProvider.changePassword(password, this.authService.token()!);
  }

  public createAccount(credential: Credential): Observable<Registration> {
    return this.accountProvider.createAccount(credential);
  }

  public deleteAccount(): Observable<void> {
    return this.accountProvider.deleteAccount(this.authService.account()!.accountId);
  }

  public publicInfo(accountIds: number[]): Observable<AccountPublic[]> {
    return this.accountProvider.publicInfo(accountIds)
  }
}
