import { inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';
import { TasksDbProvider } from './tasks-db.provider';
import { Observable } from 'rxjs';
import { CheckAnswerResponse, CreateTaskPayload, SectionItem, TaskItem, TaskListItem } from '../tasks-db.model';

export class TasksDbRestProvider implements TasksDbProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['tasks'];
  private readonly baseUrlSchool = this.environmentProvider.baseUrls['school'];

  getTaskList(page?: number): Observable<TaskListItem[]> {
    return this.httpClient.get<TaskListItem[]>(`${this.baseUrl}/tasks?size=20`);
  }

  getTask(taskId: number): Observable<TaskItem> {
    return this.httpClient.get<TaskItem>(`${this.baseUrl}/tasks/${taskId}`);
  }

  deleteTask(taskId: number): Observable<any> {
    return this.httpClient.delete(`${this.baseUrl}/tasks/${taskId}`);
  }

  createTask(task: CreateTaskPayload): Observable<TaskListItem> {
    return this.httpClient.post<TaskListItem>(`${this.baseUrl}/tasks`, task);
  }

  postSection(sections: SectionItem[]): Observable<SectionItem[]> {
    return this.httpClient.post<SectionItem[]>(`${this.baseUrl}/tasks/section`, sections);
  }

  checkAnswer(taskId: number, userAnswer: string, giveUp = false): Observable<CheckAnswerResponse> {
    return this.httpClient.post<CheckAnswerResponse>(`${this.baseUrlSchool}/tasks/${taskId}/checkAnswer`, { userAnswer, giveUp });
  }

  searchTask(step: string, filters: { [key: string]: string }): Observable<string[]> {
    let params = new HttpParams().set('step', step);

    for (const key in filters) {
      if (filters.hasOwnProperty(key)) {
        params = params.append(key, filters[key]);
      }
    }

    return this.httpClient.get<string[]>(`${this.baseUrl}/title/search`, { params });
  }

  getTaskByFilters(filters: { [key: string]: string }): Observable<TaskListItem[]> {
    const params = this.generateParams(filters);

    return this.httpClient.get<TaskListItem[]>(`${this.baseUrl}/title/tasks`, { params });
  }

  generateParams(filters: { [key: string]: string }): HttpParams {
    let params = new HttpParams();

    for (const key in filters) {
      if (filters.hasOwnProperty(key)) {
        params = params.append(key, filters[key]);
      }
    }

    return params;
  }
}
