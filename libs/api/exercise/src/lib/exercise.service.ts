import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EXERCISE_PROVIDER } from './providers/exercise.provider';
import { Exercise, ExerciseCreate } from './exercise.model';

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  private exerciseProvider = inject(EXERCISE_PROVIDER);

  public create(exercise: ExerciseCreate): Observable<Exercise> {
    return this.exerciseProvider.create(exercise);
  }

  public update(exercise: Exercise): Observable<Exercise> {
    return this.exerciseProvider.update(exercise);
  }

  public delete(id: number): Observable<void> {
    return this.exerciseProvider.delete(id);
  }

  exercise(exerciseId: number): Observable<Exercise> {
    return this.exerciseProvider.exercise(exerciseId);
  }

  exercises(): Observable<Exercise[]> {
    return this.exerciseProvider.exercises();
  }
}
