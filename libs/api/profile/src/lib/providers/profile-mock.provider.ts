import { ProfileProvider } from './profile.provider';
import { Observable, of } from 'rxjs';
import { Profile } from '../profile.model';
import { mockProfile } from './profile.mock';

export class ProfileMockProvider implements ProfileProvider {
  create(): Observable<Profile> {
    return of(mockProfile)
  }

  request(): Observable<{ requested: boolean }> {
    return of({ requested: true });
  }

  me(): Observable<Profile> {
    return of(mockProfile);
  }

  profile(): Observable<Profile> {
    return of(mockProfile);
  }

  profiles(): Observable<Profile[]> {
    return of([mockProfile]);
  }
}

