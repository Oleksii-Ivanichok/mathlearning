import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { TASKS_DB_PROVIDER } from './providers/tasks-db.provider';
import {
  CheckAnswerResponse,
  CreateTaskPayload,
  SectionItem,
  TaskListItem
} from './tasks-db.model';
import { transformTask } from './task-db.mapper';
import { Exercise } from '@sitedev/api/exercise';

@Injectable({
  providedIn: 'root',
})
export class TasksDbService {
  private tasksDBProvider = inject(TASKS_DB_PROVIDER);

  public getTaskList(page?: number): Observable<TaskListItem[]> {
    return this.tasksDBProvider.getTaskList(page);
  }

  public getTask(taskId: number): Observable<Exercise> {
    return this.tasksDBProvider.getTask(taskId).pipe(
      map(task => transformTask(task)),
    );
  }

  public checkAnswer(taskId: number, userAnswer: string, giveUp?: boolean): Observable<CheckAnswerResponse> {
    return of({
      result: 'Yes',
    })
    return this.tasksDBProvider.checkAnswer(taskId, userAnswer, giveUp);
  }

  public deleteTask(taskId: number): Observable<any> {
    return this.tasksDBProvider.deleteTask(taskId);
  }

  public createTask(task: CreateTaskPayload): Observable<TaskListItem> {
    return this.tasksDBProvider.createTask(task);
  }

  public postSection(sections: SectionItem[]): Observable<SectionItem[]> {
    return this.tasksDBProvider.postSection(sections);
  }

  public searchTask(step: string, filters: { [key: string]: string } = {}): Observable<string[]> {
    return this.tasksDBProvider.searchTask(step, filters);
  }

  public getTaskByFilters(filters: { [key: string]: string }): Observable<TaskListItem[]> {
    return this.tasksDBProvider.getTaskByFilters(filters);
  }

}
