import { inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';
import { SchoolProvider } from './school.provider';
import { Observable } from 'rxjs';
import { Staff, School, Class } from '../school.model';

export class SchoolRestProvider implements SchoolProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  school(): Observable<School> {
    return this.httpClient.get<School>(`${this.baseUrl}/`);
  }

  create(school: School): Observable<School> {
    return this.httpClient.post<School>(`${this.baseUrl}/`, school)
  }

  delete(): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/`);
  }

  isSchoolNameAvailable(schoolName: string): Observable<{ available: boolean }> {
    return this.httpClient.get<{ available: boolean }>(
      `${this.baseUrl}/isSchoolNameAvailable`,
      {
        params: new HttpParams().set('schoolName', schoolName)
      }
    );
  }

  staff(): Observable<Staff> {
    return this.httpClient.get<Staff>(`${this.baseUrl}/schoolProfiles`);
  }

  classes(): Observable<Class[]> {
    return this.httpClient.get<Class[]>(`${this.baseUrl}/classes`);
  }

  createClass(className: string): Observable<Class> {
    return this.httpClient.post<Class>(`${this.baseUrl}/class`, { name: className });
  }

  deleteClass(classId: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/class?classId=${classId}`);
  }
}
