import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ENVIRONMENT_PROVIDER } from 'libs/core/environments/src';
import { ExerciseProvider } from './exercise.provider';
import { Observable } from 'rxjs';
import { Exercise, ExerciseCreate } from '../exercise.model';

export class ExerciseRestProvider implements ExerciseProvider {
  private httpClient = inject(HttpClient);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly baseUrl = this.environmentProvider.baseUrls['school'];

  create(exercise: ExerciseCreate): Observable<Exercise> {
    return this.httpClient.post<Exercise>(`${this.baseUrl}/exercises`, exercise);
  }

  update(exercise: Exercise): Observable<Exercise> {
    return this.httpClient.put<Exercise>(`${this.baseUrl}/exercises/${exercise.id}`, exercise);
  }

  delete(exerciseId: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/exercises/${exerciseId}`);
  }

  exercise(exerciseId: number): Observable<Exercise> {
    return this.httpClient.get<Exercise>(`${this.baseUrl}/exercises/${exerciseId}`);
  }

  exercises(): Observable<Exercise[]> {
    return this.httpClient.get<Exercise[]>(`${this.baseUrl}/exercises`);
  }
}
