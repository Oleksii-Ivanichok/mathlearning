import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { SchoolRestProvider } from './school-rest.provider';
import { Staff, School, Class } from '../school.model';

export interface SchoolProvider {
  school(): Observable<School>;
  create(school: School): Observable<School>;
  delete(): Observable<void>;
  isSchoolNameAvailable(schoolName: string): Observable<{ available: boolean }>;
  staff(): Observable<Staff>;
  classes(): Observable<Class[]>;
  createClass(className: string): Observable<Class>;
  deleteClass(classId: number): Observable<void>;
}

export const SCHOOL_PROVIDER = new InjectionToken<SchoolProvider>(
  'SchoolProvider',
  { factory: () => new SchoolRestProvider() }
);
