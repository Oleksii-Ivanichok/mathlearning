import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { SCHOOL_PROVIDER } from './providers/school.provider';
import { Staff, School, Class } from './school.model';
import { AvailabilityService } from '@sitedev/common/cdk';

@Injectable({
  providedIn: 'root'
})
export class SchoolService implements AvailabilityService {
  private schoolProvider = inject(SCHOOL_PROVIDER);
  public isAvailable = this.isSchoolNameAvailable;

  public school(): Observable<School> {
    return this.schoolProvider.school();
  }

  public create(school: School): Observable<School> {
    return this.schoolProvider.create(school);
  }

  public delete(): Observable<void> {
    return this.schoolProvider.delete();
  }

  public isSchoolNameAvailable(name: string): Observable<boolean> {
    return this.schoolProvider.isSchoolNameAvailable(name).pipe(
      map(({ available }) => available)
    );
  }

  public profiles(): Observable<Staff> {
    return this.schoolProvider.staff();
  }

  public getClasses() : Observable<Class[]> {
    return this.schoolProvider.classes();
  }

  public createClass(className: string): Observable<Class> {
    return this.schoolProvider.createClass(className);
  }

  public deleteClass(classId: number): Observable<void> {
    return this.schoolProvider.deleteClass(classId);
  }
}
