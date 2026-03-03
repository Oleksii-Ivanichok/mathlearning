import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MATHPAR_PROVIDER } from './providers/mathpar.provider';
import { CalculatePayload, CalculateResult } from './mathpar.model';

@Injectable({
  providedIn: 'root'
})
export class MathparService {
  private mathparProvider = inject(MATHPAR_PROVIDER);

  public calculate(payload: CalculatePayload): Observable<CalculateResult> {
    return this.mathparProvider.calculate(payload);
  }
}
