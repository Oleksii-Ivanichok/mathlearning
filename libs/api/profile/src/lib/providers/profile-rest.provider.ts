import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';
import { ProfileProvider } from './profile.provider';
import { Observable } from 'rxjs';
import { Profile, ProfileCreate, ProfileRequest } from '../profile.model';

export class ProfileRestProvider implements ProfileProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  create(profile: ProfileCreate): Observable<Profile> {
    return this.httpClient.post<Profile>(`${this.baseUrl}/profile/`, profile);
  }

  request(profile: ProfileRequest): Observable<{ requested: boolean }> {
    return this.httpClient.post<{ requested: boolean }>(`${this.baseUrl}/profile/requestProfile`, profile);
  }

  me(): Observable<Profile> {
    return this.httpClient.get<Profile>(`${this.baseUrl}/profile/me`)
  }

  profile(profileId: number): Observable<Profile> {
    return this.httpClient.get<Profile>(`${this.baseUrl}/profile/${profileId}`)
  }

  profiles(): Observable<Profile[]> {
    return this.httpClient.get<Profile[]>(`${this.baseUrl}/profile/list-profiles`)
  }
}
