import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { Task } from '@sitedev/api/task';
import { TasksRestProvider } from './tasks-rest.provider';

export interface TasksProvider {
  create(exerciseId: number, tasks: Task[]): Observable<Task[]>;
  update(exerciseId: number, tasks: Task[]): Observable<Task[]>;
  delete(exerciseId: number, taskIds: number[]): Observable<void>;
}

export const TASKS_PROVIDER = new InjectionToken<TasksProvider>(
  'TasksProvider',
  { factory: () => new TasksRestProvider() }
);
