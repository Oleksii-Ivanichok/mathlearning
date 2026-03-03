import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { ExerciseRestProvider } from './exercise-rest.provider';
import { Exercise, ExerciseCreate } from '../exercise.model';

export interface ExerciseProvider {
  create(exercise: ExerciseCreate): Observable<Exercise>;
  update(exercise: Exercise): Observable<Exercise>;
  delete(exerciseId: number): Observable<void>;
  exercise(exerciseId: number): Observable<Exercise>;
  exercises(): Observable<Exercise[]>;
}

export const EXERCISE_PROVIDER = new InjectionToken<ExerciseProvider>(
  'ExerciseProvider',
  { factory: () => new ExerciseRestProvider() }
);
