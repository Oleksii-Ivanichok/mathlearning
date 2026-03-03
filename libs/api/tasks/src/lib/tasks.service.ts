import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TASKS_PROVIDER } from './providers/tasks.provider';
import { Task } from '@sitedev/api/task';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private tasksProvider = inject(TASKS_PROVIDER);

  public create(exerciseId: number, tasks: Task[]): Observable<Task[]> {
    return this.tasksProvider.create(exerciseId, tasks);
  }

  public update(exerciseId: number, tasks: Task[]): Observable<Task[]> {
    return this.tasksProvider.update(exerciseId, tasks);
  }

  public delete(exerciseId: number, taskIds: number[]): Observable<void> {
    return this.tasksProvider.delete(exerciseId, taskIds);
  }
}
