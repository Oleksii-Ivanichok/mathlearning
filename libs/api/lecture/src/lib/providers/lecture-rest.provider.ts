import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from 'libs/core/environments/src';
import { LectureProvider } from './lecture.provider';
import { Observable } from 'rxjs';
import { Lecture } from '../lecture.model';

export class LectureRestProvider implements LectureProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  create(lecture: Lecture): Observable<Lecture> {
    return this.httpClient.post<Lecture>(`${this.baseUrl}/lectures`, lecture);
  }

  update(lecture: Lecture): Observable<Lecture> {
    return this.httpClient.put<Lecture>(`${this.baseUrl}/lectures/${lecture.id}`, lecture);
  }

  lecture(lectureId: number): Observable<Lecture> {
    return this.httpClient.get<Lecture>(`${this.baseUrl}/lectures/${lectureId}`);
  }

  lectures(): Observable<Lecture[]> {
    return this.httpClient.get<Lecture[]>(`${this.baseUrl}/lectures`);
  }
}
