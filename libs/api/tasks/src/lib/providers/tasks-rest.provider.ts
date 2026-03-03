import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from 'libs/core/environments/src';
import { TasksProvider } from './tasks.provider';
import { Observable } from 'rxjs';
import { Task } from '@sitedev/api/task';

export class TasksRestProvider implements TasksProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  create(exerciseId: number, tasks: Task[]): Observable<Task[]> {
    return this.httpClient.post<Task[]>(`${this.baseUrl}/exercises/${exerciseId}/tasks`, tasks);
  }

  update(exerciseId: number, tasks: Task[]): Observable<Task[]> {
    return this.httpClient.put<Task[]>(`${this.baseUrl}/exercises/${exerciseId}/tasks`, tasks);
  }

  delete(exerciseId: number, taskIds: number[]): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/exercises/${exerciseId}/tasks`, { body: taskIds });
  }
}
