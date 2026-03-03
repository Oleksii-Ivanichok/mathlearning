import { ExerciseProvider } from './exercise.provider';
import { Observable, of } from 'rxjs';
import { Exercise } from '../exercise.model';
import { mockExercise } from './exercise.mock';

export class ExerciseMockProvider implements ExerciseProvider {
  create(): Observable<Exercise> {
    return of(mockExercise);
  }

  update(): Observable<Exercise> {
    return of(mockExercise);
  }

  delete(): Observable<void> {
    return of();
  }

  exercise(): Observable<Exercise> {
    return of(mockExercise);
  }

  exercises(): Observable<Exercise[]> {
    return of([mockExercise]);
  }
}

