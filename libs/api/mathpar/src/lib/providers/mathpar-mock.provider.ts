import { MathparProvider } from './mathpar.provider';
import { Observable, of } from 'rxjs';
import { CalculateResult } from '../mathpar.model';
import { mockCalculate } from './mathpar.mock';

export class MathparMockProvider implements MathparProvider {
  calculate(): Observable<CalculateResult> {
    return of(mockCalculate);
  }
}

