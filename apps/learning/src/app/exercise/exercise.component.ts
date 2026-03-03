import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Exercise } from '@sitedev/api/exercise';
import { ActivatedRoute, Data, Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import {
  Answer,
  AnswerForm,
  Solution,
  SolutionForm,
  Task,
  TaskForm,
  TaskType,
} from '@sitedev/api/task';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CalculatorComponent } from './calculator/calculator.component';
import { ToolboxComponent } from './toolbox/toolbox.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { TasksService } from '@sitedev/api/tasks';
import { MatIconModule } from '@angular/material/icon';
import { ActiveSectionService } from './active-section.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltip } from '@angular/material/tooltip';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TasksModalComponent } from './tasks-modal/tasks-modal.component';
import { CreateTaskComponent } from './create-task/create-task.component';
import {
  CreateTaskPayload,
  TaskListItem,
  TasksDbService,
} from '@sitedev/api/tasks-db';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatExpansionModule,
    ReactiveFormsModule,
    CalculatorComponent,
    ToolboxComponent,
    MatIconModule,
    MatSlideToggleModule,
    MatTooltip,
  ],
  selector: 'app-exercise',
  templateUrl: './exercise.component.html',
  styleUrl: './exercise.component.scss',
})
export class ExerciseComponent implements OnInit {
  public readonly taskType = TaskType;
  public readonly console = console;
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private formBuilder = inject(FormBuilder);
  private nonNullableFormBuilder = inject(NonNullableFormBuilder);
  private tasksService = inject(TasksService);
  private tasksDbService = inject(TasksDbService);
  public activeSectionService = inject(ActiveSectionService);
  private readonly dialog = inject(MatDialog);

  public exercise$: Observable<Exercise>;
  public activeTask: number = 0;
  public taskTitle: string = '';
  public taskId?: number;

  studentMod = this.nonNullableFormBuilder.control<boolean>(false);
  tasks = this.formBuilder.array<FormGroup<TaskForm>>([]);

  constructor() {
    this.exercise$ = this.activatedRoute.data.pipe(
      takeUntilDestroyed(),
      map((data: Data): Exercise => data['exercise']),
    );
  }

  ngOnInit(): void {
    // this.exercise$.subscribe((exercise) => this.addTasks(exercise));
  }

  addTasks(exercise: Exercise): void {
    exercise.tasks?.forEach((task) => this.addTask({ type: task.type!, task }));
  }

  addTask({
    type,
    index,
    task,
  }: {
    type: TaskType;
    index?: number;
    task?: Task;
  }) {
    index = index ?? this.tasks.length;
    const form: FormGroup<TaskForm> = this.formBuilder.group<TaskForm>({
      definition: this.formBuilder.control(task?.definition || null),
      id: this.formBuilder.control(task?.id || { value: null, disabled: true }),
      latex: this.formBuilder.control(task?.latex || null),
      maxGrade: this.formBuilder.control(task?.maxGrade || null),
      maxNumberOfAttempts: this.formBuilder.control(
        task?.maxNumberOfAttempts || null,
      ),
      minusGradeForTip: this.formBuilder.control(
        task?.minusGradeForTip || null,
      ),
      tip: this.formBuilder.control(task?.tip || null),
      type: this.formBuilder.control(type),
      weight: this.formBuilder.control(task?.weight || null),
      solutions: this.formBuilder.array<FormGroup<SolutionForm>>([]),
      solutionsStudent: this.formBuilder.array<FormGroup<SolutionForm>>([]),
      answers: this.formBuilder.array<FormGroup<AnswerForm>>([]),
      answersStudent: this.formBuilder.array<FormGroup<AnswerForm>>([]),
    });
    this.addSolution(form.controls.solutionsStudent);
    this.addSolutions(form.controls.solutions, task?.solutions);
    this.addAnswers(form.controls.answers, task?.answers);
    this.addAnswer(form.controls.answersStudent);
    this.tasks.insert(index, form);
  }

  addSolutions(
    array: FormArray<FormGroup<SolutionForm>>,
    solutions?: Solution[],
  ): void {
    if (solutions?.length) {
      solutions.forEach((solution) =>
        this.addSolution(array, array.length, solution),
      );
    } else {
      this.addSolution(array, array.length);
    }
  }

  addSolution(
    array: FormArray<FormGroup<SolutionForm>>,
    index: number = 0,
    solution?: Solution,
  ): void {
    const form = this.formBuilder.group<SolutionForm>({
      id: this.formBuilder.control(
        solution?.id || { value: null, disabled: true },
      ),
      definition: this.formBuilder.control(solution?.definition || null),
      latex: this.formBuilder.control(solution?.latex || null),
      ordinal: this.formBuilder.control(solution?.ordinal || array.length),
      output: this.formBuilder.control(solution?.output || null),
    });
    array.insert(index, form);
  }

  removeSolution(
    array: FormArray<FormGroup<SolutionForm>>,
    index: number,
  ): void {
    if (!index) return;
    array.removeAt(index);
  }

  cleanSolution(control: FormControl<string>): void {
    control.setValue('');
  }

  addAnswers(
    array: FormArray<FormGroup<AnswerForm>>,
    answers?: Answer[],
  ): void {
    if (answers?.length) {
      answers.forEach((answer) => this.addAnswer(array, answer));
    } else {
      this.addAnswer(array);
    }
  }

  addAnswer(array: FormArray<FormGroup<AnswerForm>>, answer?: Answer): void {
    const form = this.formBuilder.group<AnswerForm>({
      id: this.formBuilder.control(
        answer?.id || { value: null, disabled: true },
      ),
      answer: this.formBuilder.control(answer?.answer || null),
      isCorrect: this.formBuilder.control(answer?.isCorrect || null),
    });
    array.push(form);
  }

  removeAnswer(array: FormArray<FormGroup<AnswerForm>>, index: number): void {
    array.removeAt(index);
  }

  setActiveTask(index: number): void {
    this.activeTask = index;
  }

  removeTask() {
    this.tasks.removeAt(this.activeTask);
  }

  log() {
    console.log(this.studentMod.value);
  }

  save() {
    const sectionPayload = this.tasks.value.map((task) => {
      const answer = task.solutions![0].definition;
      return {
        taskId: this.taskId,
        task: task.definition,
        answer: answer,
        tip: task.tip,
        hasAnswer: !!answer,
      };
    });
    this.tasksDbService.postSection(sectionPayload).subscribe();
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = (e) => {
        this.tasks.clear();
        const fileContent: string = e.target!.result as string;
        const parsedData = this.parseFileContent(fileContent);
        parsedData.forEach((task) => {
          this.addTask({ type: TaskType.Input, task });
        });
      };

      reader.readAsText(file);
    }

    event.target.value = '';
  }

  parseFileContent(
    content: string,
  ): { definition: string; solutions: { definition: string }[] }[] {
    const sections = content.split('"==="');

    const parsedData: {
      definition: string;
      solutions: { definition: string }[];
    }[] = [];

    sections.forEach((section) => {
      const definition = section.split('"---"')[0];
      const solution = section.split('"---"')[1];
      if (definition && solution) {
        parsedData.push({
          definition: definition,
          solutions: [{ definition: solution }],
        });
      }
    });

    return parsedData;
  }

  download() {
    let saveString = '';
    this.tasks.value.forEach((task) => {
      saveString +=
        task.definition +
        '\n"---"\n' +
        task.solutions![0].definition +
        '\n"==="\n';
    });
    const blob = new Blob([saveString], { type: 'text/plain' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${this.taskTitle}.txt`;
    link.click();
  }

  loadTask() {
    this.tasksDbService.getTaskList().subscribe((tasks) => {
      const dialogRef: MatDialogRef<TasksModalComponent, TaskListItem> =
        this.dialog.open(TasksModalComponent, {
          data: tasks,
          height: '95vh',
          width: '-webkit-fill-available',
          maxWidth: '90vw',
        });

      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.tasksDbService.getTask(result.id).subscribe((response) => {
            this.taskTitle = result.task;
            this.taskId = result.id;
            this.saveTaskIdToUrl();
            this.tasks.clear();
            response.tasks?.forEach((task) =>
              this.addTask({ type: task.type!, task }),
            );
          });
        }
      });
    });
  }

  createTask() {
    const dialogRef = this.dialog.open(CreateTaskComponent, {
      width: '-webkit-fill-available',
      maxWidth: '90vw',
    });

    dialogRef.afterClosed().subscribe((task: CreateTaskPayload) => {
      if (!task) return;
      this.tasksDbService.createTask(task).subscribe((task) => {
        this.taskTitle = task.task;
        this.taskId = task.id;
        this.saveTaskIdToUrl();

        this.tasks.clear();
      });
    });
  }

  saveTaskIdToUrl() {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: { taskId: this.taskId },
      queryParamsHandling: 'merge',
    });
  }
}
