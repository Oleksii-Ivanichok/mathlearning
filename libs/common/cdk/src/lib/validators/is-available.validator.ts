import { inject, Injectable, InjectionToken } from '@angular/core';
import { AbstractControl, AsyncValidator, ValidationErrors } from '@angular/forms';
import { catchError, exhaustMap, map, Observable, of, timer } from 'rxjs';

export const AVAILABILITY_SERVICE = new InjectionToken<AvailabilityService>('AvailabilityService');

export interface AvailabilityService {
  isAvailable(value: string): Observable<boolean>;
}

@Injectable()
export class IsAvailableValidator implements AsyncValidator {
  private availabilityService = inject(AVAILABILITY_SERVICE);

  validate(control: AbstractControl): Observable<ValidationErrors | null> {
    if (!control.value) {
      return of(null);
    }
    return timer(1000).pipe(
      exhaustMap(() => this.availabilityService.isAvailable(control.value)),
      map((available) => (available ? null : { taken: true })),
      catchError(() => of(null))
    );
  }
}
