import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TASK_PROVIDER } from './providers/task.provider';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private taskProvider = inject(TASK_PROVIDER);

  public create(exerciseId: number, task: Task): Observable<Task> {
    return this.taskProvider.create(exerciseId, task);
  }

  public update(exerciseId: number, task: Task): Observable<Task> {
    return this.taskProvider.update(exerciseId, task);
  }

  public delete(exerciseId: number, taskId: number): Observable<void> {
    return this.taskProvider.delete(exerciseId, taskId);
  }
}
