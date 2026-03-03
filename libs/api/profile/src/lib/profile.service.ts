import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { PROFILE_PROVIDER } from './providers/profile.provider';
import { Profile, ProfileCreate, ProfileRequest } from './profile.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileProvider = inject(PROFILE_PROVIDER);

  public create(profile: ProfileCreate): Observable<Profile> {
    return this.profileProvider.create(profile);
  }

  public request(profile: ProfileRequest): Observable<boolean> {
    return this.profileProvider.request(profile).pipe(
      map(({ requested }) => requested)
    );
  }

  public me(): Observable<Profile> {
    return this.profileProvider.me();
  }

  public profile(id: number): Observable<Profile> {
    return this.profileProvider.profile(id);
  }

  public profiles(): Observable<Profile[]> {
    return this.profileProvider.profiles();
  }
}
