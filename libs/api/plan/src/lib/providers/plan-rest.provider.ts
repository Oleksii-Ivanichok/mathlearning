import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from 'libs/core/environments/src';
import { PlanProvider } from './plan.provider';
import { Observable } from 'rxjs';
import { Plan } from '../plan.model';

export class PlanRestProvider implements PlanProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  create(plan: Plan): Observable<Plan> {
    return this.httpClient.post<Plan>(`${this.baseUrl}/plans`, plan);
  }

  update(plan: Plan): Observable<Plan> {
    return this.httpClient.put<Plan>(`${this.baseUrl}/plans/${plan.id}`, plan);
  }

  delete(planId: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/plans/${planId}`);
  }

  plan(planId: number): Observable<Plan> {
    return this.httpClient.get<Plan>(`${this.baseUrl}/plans/${planId}`);
  }

  plans(): Observable<Plan[]> {
    return this.httpClient.get<Plan[]>(`${this.baseUrl}/plans`);
  }
}
