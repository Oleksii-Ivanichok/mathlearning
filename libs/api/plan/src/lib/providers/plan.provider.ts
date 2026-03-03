import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { PlanRestProvider } from './plan-rest.provider';
import { Plan } from '../plan.model';

export interface PlanProvider {
  create(plan: Plan): Observable<Plan>;
  update(plan: Plan): Observable<Plan>;
  delete(planId: number): Observable<void>;
  plan(planId: number): Observable<Plan>;
  plans(): Observable<Plan[]>;
}

export const PLAN_PROVIDER = new InjectionToken<PlanProvider>(
  'PlanProvider',
  { factory: () => new PlanRestProvider() }
);
