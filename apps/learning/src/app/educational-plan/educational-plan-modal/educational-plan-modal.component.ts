import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { ExercisesModalComponent } from '../../components/exercises-modal/exercises-modal.component';
import { Plan, PlanService } from '@sitedev/api/plan';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Exercise } from '@sitedev/api/exercise';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';
import { WeekTableComponent } from 'learning/app/educational-plan/week-table/week-table.component';

@Component({
  standalone: true,
  selector: 'app-educational-plan-modal',
  imports: [
    CommonModule,
    MatDialogTitle,
    MatDialogContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatButton,
    MatDialogClose,
    MatDialogActions,
    MatInput,
    MatTableModule,
    MatCheckbox,
    MatTooltip,
    MatIcon,
    MatButtonModule,
    WeekTableComponent,
  ],
  templateUrl: './educational-plan-modal.component.html',
  styleUrl: './educational-plan-modal.component.scss',
})
export class EducationalPlanModalComponent implements OnInit {
  eduPlan = inject<Plan>(MAT_DIALOG_DATA);
  public columns: string[] = [
    'name',
    'description',
    'maxNumberOfAttempts',
    'timeLimitSeconds',
    'canSeeTasksResultsBeforeComplete',
    'maxGrade',
    'delete',
  ];
  public dataSource: MatTableDataSource<Exercise> = new MatTableDataSource();

  private planService = inject(PlanService);
  public isEditMode = !!this.eduPlan;
  private dialog = inject(MatDialog);
  private exercises: Exercise[] = [];

  public form: FormGroup = new FormGroup({
    id: new FormControl(''),
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    numbersOfWeeks: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    // if (this.isEditMode) {
    //   this.planService.plan(this.eduPlan.id!).subscribe((plan) => {
    //     this.eduPlan = plan;
    //     this.form.patchValue(this.eduPlan);
    //     // this.dataSource.data = this.eduPlan.exercises || [];
    //   });
    // } else {
    //   this.eduPlan = {
    //     description: '',
    //     name: '',
    //     // exercises: [],
    //   };
    // }
    console.log(this.eduPlan);
  }

  selectExercise() {
    const dialogRef = this.dialog.open(ExercisesModalComponent, {
      // data: this.eduPlan.exercises,
      width: '-webkit-fill-available',
      maxWidth: '90vw',
    });

    dialogRef.afterClosed().subscribe((result) => {
      // if (result) {
      //   this.eduPlan.exercises = result;
      //   this.dataSource.data = this.eduPlan.exercises!;
      // }
    });
  }

  getEduPlan() {
    return {
      ...this.form.value,
      // exercises: this.eduPlan.exercises!.map((exercise) => {
      //   return {
      //     id: exercise.id,
      //   };
      // }),
    };
  }

  // deleteExercise(element: Exercise) {
  //   this.eduPlan.exercises = this.eduPlan.exercises!.filter(
  //     (exercise) => exercise.id !== element.id,
  //   );
  //   this.dataSource.data = this.eduPlan.exercises;
  // }
}
