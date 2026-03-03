import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from 'libs/core/environments/src';
import { TaskProvider } from './task.provider';
import { Observable } from 'rxjs';
import { Task } from '../task.model';

export class TaskRestProvider implements TaskProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  create(exerciseId: number, task: Task): Observable<Task> {
    return this.httpClient.post<Task>(`${this.baseUrl}/exercises/${exerciseId}/task`, task);
  }

  update(exerciseId: number, task: Task): Observable<Task> {
    return this.httpClient.put<Task>(`${this.baseUrl}/exercises/${exerciseId}/tasks/${task.id}`, task);
  }

  delete(exerciseId: number, taskId: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/exercises/${exerciseId}/tasks/${taskId}`);
  }
}
