import { SchoolProvider } from './school.provider';
import { Observable, of } from 'rxjs';
import { Staff, School } from '../school.model';
import { mockProfiles, mockSchool } from './school.mock';

export class SchoolMockProvider implements SchoolProvider {
  school(): Observable<School> {
    return of(mockSchool);
  }

  create(): Observable<School> {
    return of(mockSchool);
  }

  delete(): Observable<void> {
    return of();
  }

  isSchoolNameAvailable(): Observable<{ available: boolean }> {
    return of({ available: true });
  }

  staff(): Observable<Staff> {
    return of(mockProfiles);
  }
}

