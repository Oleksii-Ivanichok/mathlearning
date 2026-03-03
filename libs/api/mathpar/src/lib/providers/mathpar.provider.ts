import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { MathparRestProvider } from './mathpar-rest.provider';
import { CalculatePayload, CalculateResult } from '../mathpar.model';

export interface MathparProvider {
  calculate(payload: CalculatePayload): Observable<CalculateResult>;
}

export const MATHPAR_PROVIDER = new InjectionToken<MathparProvider>(
  'MathparProvider',
  { factory: () => new MathparRestProvider() }
);
