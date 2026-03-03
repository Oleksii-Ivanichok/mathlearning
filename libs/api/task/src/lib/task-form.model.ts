import { TaskType } from './task.model';
import { FormArray, FormControl, FormGroup } from '@angular/forms';

export interface TaskForm {
  definition: FormControl<string | null>;
  id: FormControl<number | null>;
  latex: FormControl<string | null>;
  maxGrade: FormControl<number | null>;
  maxNumberOfAttempts: FormControl<number | null>;
  minusGradeForTip: FormControl<number | null>;
  tip: FormControl<string | null>;
  type: FormControl<TaskType | null>;
  weight: FormControl<number | null>;
  solutions: FormArray<FormGroup<SolutionForm>>;
  solutionsStudent: FormArray<FormGroup<SolutionForm>>;
  answers: FormArray<FormGroup<AnswerForm>>;
  answersStudent: FormArray<FormGroup<AnswerForm>>;
}

export interface SolutionForm {
  id: FormControl<number | null>;
  definition: FormControl<string | null>;
  latex: FormControl<string | null>;
  ordinal: FormControl<number | null>;
  output: FormControl<string | null>;
}

export interface AnswerForm {
  answer: FormControl<string | null>;
  id: FormControl<number | null>;
  isCorrect: FormControl<boolean | null>;
}
