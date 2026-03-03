import { PlanProvider } from './plan.provider';
import { Observable, of } from 'rxjs';
import { Plan } from '../plan.model';
import { mockPlan } from './plan.mock';

export class PlanMockProvider implements PlanProvider {
  create(): Observable<Plan> {
    return of(mockPlan);
  }

  update(): Observable<Plan> {
    return of(mockPlan);
  }

  delete(): Observable<void> {
    return of();
  }

  plan(): Observable<Plan> {
    return of(mockPlan);
  }

  plans(): Observable<Plan[]> {
    return of([mockPlan]);
  }
}

