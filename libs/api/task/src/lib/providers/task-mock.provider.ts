import { TaskProvider } from './task.provider';
import { Observable, of } from 'rxjs';
import { mockTask } from './task.mock';
import { Task } from '@sitedev/api/task';

export class TaskMockProvider implements TaskProvider {
  create(): Observable<Task> {
    return of(mockTask);
  }

  update(): Observable<Task> {
    return of(mockTask);
  }

  delete(): Observable<void> {
    return of();
  }
}

