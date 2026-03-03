import { LectureProvider } from './lecture.provider';
import { Observable, of } from 'rxjs';
import { Lecture } from '../lecture.model';
import { mockLecture } from './lecture.mock';

export class LectureMockProvider implements LectureProvider {
  create(): Observable<Lecture> {
    return of(mockLecture);
  }

  update(): Observable<Lecture> {
    return of(mockLecture);
  }

  lecture(): Observable<Lecture> {
    return of(mockLecture);
  }

  lectures(): Observable<Lecture[]> {
    return of([mockLecture]);
  }
}

