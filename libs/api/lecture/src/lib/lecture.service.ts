import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LECTURE_PROVIDER } from './providers/lecture.provider';
import { Lecture } from './lecture.model';

@Injectable({
  providedIn: 'root'
})
export class LectureService {
  private lectureProvider = inject(LECTURE_PROVIDER);

  public create(lecture: Lecture): Observable<Lecture> {
    return this.lectureProvider.create(lecture);
  }

  public update(lecture: Lecture): Observable<Lecture> {
    return this.lectureProvider.update(lecture);
  }

  public lecture(lectureId: number): Observable<Lecture> {
    return this.lectureProvider.lecture(lectureId);
  }

  public lectures(): Observable<Lecture[]> {
    return this.lectureProvider.lectures();
  }
}
