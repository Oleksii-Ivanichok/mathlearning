import {
  Component,
  computed,
  effect,
  EventEmitter,
  inject,
  input,
  Input,
  output,
  Output,
  signal,
  WritableSignal,
} from '@angular/core';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  AnswerForm,
  Solution,
  SolutionForm,
  Task,
  TaskForm,
} from '@sitedev/api/task';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SectionComponent } from './section/section.component';
import { CalculateResult, MathparService } from '@sitedev/api/mathpar';
import { concatMap, from, reduce, Subject, tap } from 'rxjs';
import { MatTooltip } from '@angular/material/tooltip';
import { TasksDbService } from '@sitedev/api/tasks-db';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [
    CdkTextareaAutosize,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule,
    SectionComponent,
    MatTooltip,
  ],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.scss',
})
export class CalculatorComponent {
  form = input.required<FormGroup<TaskForm>>();
  studentMod = input.required<boolean>();
  isExercise = input<boolean>(false);
  addSolution = output<void>();
  removeSolution = output<void>();
  cleanSolution = output<void>();

  private formBuilder = inject(FormBuilder);
  private mathparService = inject(MathparService);
  private tasksDbService = inject(TasksDbService);
  private activatedRoute = inject(ActivatedRoute);

  public calculations = signal<CalculateResult[]>([]);

  public isChecked = false;
  public isCorrect = false;

  condition = computed<FormGroup<SolutionForm>>(() => {
    const controls = this.form().controls;
    return this.formBuilder.group<SolutionForm>({
      id: controls.id,
      definition: controls.definition,
      latex: controls.latex,
      ordinal: this.formBuilder.control(0),
      output: this.formBuilder.control(''),
    });
  });

  get solutions(): FormArray<FormGroup<SolutionForm>> {
    return this.studentMod()
      ? this.form().controls.solutionsStudent
      : this.form().controls.solutions;
  }

  get answers(): FormArray<FormGroup<AnswerForm>> {
    return this.studentMod()
      ? this.form().controls.answersStudent
      : this.form().controls.answers;
  }

  constructor() {
    effect(() => {
      const calculations = this.calculations();
      calculations.forEach((calculation, index) => {
        switch (index) {
          case 0:
            this.condition().patchValue({
              latex: calculation.latex,
              output: calculation.result,
            });
            break;
          // @ts-ignore
          case calculations.length - 1:
            this.answers.controls[0].patchValue({
              answer: calculation.result,
            });
          default:
            this.solutions.controls[index - 1].patchValue({
              latex: calculation.latex,
              output: calculation.result,
            });
        }
      });
    });
  }

  run(withCheck: boolean = false, giveUp: boolean = false): void {
    const form = this.form().getRawValue() as Task;
    const solutions = this.solutions.getRawValue() as Solution[];
    const tasks: string[] = solutions.reduce<string[]>(
      (acc, solution) => {
        acc.push(solution.definition ? solution.definition : '');
        return acc;
      },
      ['\\clean();', form.definition],
    );
    from(tasks)
      .pipe(
        concatMap((task: string) => {
          return this.mathparService.calculate({ task });
        }),
        reduce((acc: CalculateResult[], response, index) => {
          index && acc.push(response);
          return acc;
        }, []),
      )
      .subscribe((calculations) =>
        this.calculations.update(() => calculations),
      );
    if (withCheck) {
      const taskId: number = this.activatedRoute.snapshot.queryParams['taskId'];

      this.tasksDbService
        .checkAnswer(taskId, tasks[1], giveUp)
        .subscribe((res) => {
          console.log(res);
          this.isChecked = true;
          if (res.result === 'YES') {
            this.isCorrect = true;
          }
        });
    }
  }

  onAddSolution(): void {
    this.addSolution.emit();
  }

  onRemoveSolution(): void {
    this.removeSolution.emit();
  }

  onCleanSolution(): void {
    this.cleanSolution.emit();
  }

}
