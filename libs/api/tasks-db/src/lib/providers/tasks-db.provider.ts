import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { TasksDbRestProvider } from './tasks-db-rest.provider';
import { CheckAnswerResponse, CreateTaskPayload, SectionItem, TaskItem, TaskListItem } from '../tasks-db.model';

export interface TasksDbProvider {
  getTaskList(page?: number): Observable<TaskListItem[]>;
  getTask(taskId: number): Observable<TaskItem>;
  deleteTask(taskId: number): Observable<null>;
  createTask(task: CreateTaskPayload): Observable<TaskListItem>;
  postSection(sections: SectionItem[]): Observable<SectionItem[]>;
  checkAnswer(taskId: number, userAnswer: string, giveUp?: boolean): Observable<CheckAnswerResponse>;
  searchTask(step: string, filters: { [key: string]: string }): Observable<string[]>;
  getTaskByFilters(filters: { [key: string]: string }): Observable<TaskListItem[]>;
}

export const TASKS_DB_PROVIDER = new InjectionToken<TasksDbProvider>(
  'TasksDbProvider',
  { factory: () => new TasksDbRestProvider() }
);
