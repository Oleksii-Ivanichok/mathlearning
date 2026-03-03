import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { LectureRestProvider } from './lecture-rest.provider';
import { Lecture } from '@sitedev/api/lecture';

export interface LectureProvider {
  create(lecture: Lecture): Observable<Lecture>;
  update(lecture: Lecture): Observable<Lecture>;
  lecture(lectureId: number): Observable<Lecture>;
  lectures(): Observable<Lecture[]>;
}

export const LECTURE_PROVIDER = new InjectionToken<LectureProvider>(
  'LectureProvider',
  { factory: () => new LectureRestProvider() }
);
