import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from 'libs/core/environments/src';
import { MathparProvider } from './mathpar.provider';
import { Observable } from 'rxjs';
import { CalculatePayload, CalculateResult } from '../mathpar.model';

export class MathparRestProvider implements MathparProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['mathpar'];

  calculate(payload: CalculatePayload): Observable<CalculateResult> {
    return this.httpClient.post<CalculateResult>( `${this.baseUrl}/calc`, payload);
  }
}
