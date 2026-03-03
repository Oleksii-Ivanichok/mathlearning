import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PLAN_PROVIDER } from './providers/plan.provider';
import { Plan } from './plan.model';

@Injectable({
  providedIn: 'root'
})
export class PlanService {
  private planProvider = inject(PLAN_PROVIDER);

  public create(plan: Plan): Observable<Plan> {
    return this.planProvider.create(plan);
  }

  public update(plan: Plan): Observable<Plan> {
    return this.planProvider.update(plan);
  }

  public delete(planId: number): Observable<void> {
    return this.planProvider.delete(planId);
  }

  public plan(planId: number): Observable<Plan> {
    return this.planProvider.plan(planId);
  }

  public plans(): Observable<Plan[]> {
    return this.planProvider.plans();
  }
}
