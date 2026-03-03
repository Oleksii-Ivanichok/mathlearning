import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { TaskRestProvider } from './task-rest.provider';
import { Task } from '../task.model';

export interface TaskProvider {
  create(exerciseId: number, task: Task): Observable<Task>;
  update(exerciseId: number, task: Task): Observable<Task>;
  delete(exerciseId: number, taskId: number): Observable<void>;
}

export const TASK_PROVIDER = new InjectionToken<TaskProvider>(
  'TaskProvider',
  { factory: () => new TaskRestProvider() }
);
