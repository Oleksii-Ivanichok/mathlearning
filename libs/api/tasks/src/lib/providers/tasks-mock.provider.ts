import { TasksProvider } from './tasks.provider';
import { Observable, of } from 'rxjs';
import { mockTasks } from './tasks.mock';
import { Task } from '@sitedev/api/task';

export class TasksMockProvider implements TasksProvider {
  create(): Observable<Task[]> {
    return of(mockTasks);
  }

  update(): Observable<Task[]> {
    return of(mockTasks);
  }

  delete(): Observable<void> {
    return of();
  }
}

