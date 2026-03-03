import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { ProfileRestProvider } from './profile-rest.provider';
import { Profile, ProfileCreate, ProfileRequest } from '../profile.model';

export interface ProfileProvider {
  create(profile: ProfileCreate): Observable<Profile>;
  request(profile: ProfileRequest): Observable<{ requested: boolean }>;
  me(): Observable<Profile>;
  profile(profileId: number): Observable<Profile>;
  profiles(): Observable<Profile[]>;
}

export const PROFILE_PROVIDER = new InjectionToken<ProfileProvider>(
  'ProfileProvider',
  { factory: () => new ProfileRestProvider() }
);
