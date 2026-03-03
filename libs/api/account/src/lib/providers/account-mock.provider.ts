import { AccountProvider } from './account.provider';
import { Observable, of } from 'rxjs';
import { mockAccountPublic } from './account.mock';
import { AccountPublic } from '../account.model';

export class AccountMockProvider implements AccountProvider {
  changePassword(): Observable<void> {
    return of();
  }

  deleteAccount(): Observable<void> {
    return of();
  }

  publicInfo(): Observable<AccountPublic[]> {
    return of([mockAccountPublic]);
  }
}

