import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Exercise, ExerciseService } from '@sitedev/api/exercise';
import { FormsModule } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle
} from '@angular/material/dialog';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef, MatHeaderRow, MatHeaderRowDef, MatNoDataRow, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatPaginator } from '@angular/material/paginator';
import { MatInput } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  standalone: true,
  selector: 'app-exercises-modal',
  imports: [
    CommonModule,
    FormsModule,
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent,
    MatCell,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatIconButton,
    MatTooltip,
    MatHeaderCellDef,
    MatCellDef,
    MatIcon,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatNoDataRow,
    MatCheckbox,
    MatPaginator,
    MatFormFieldModule,
    MatInput,
  ],
  templateUrl: './exercises-modal.component.html',
  styleUrl: './exercises-modal.component.scss',
})
export class ExercisesModalComponent implements OnInit, AfterViewInit {
  exercises = inject<Exercise[]>(MAT_DIALOG_DATA);

  private exerciseService = inject(ExerciseService);
  public columns: string[] = [
    'name',
    'description',
    'maxNumberOfAttempts',
    'timeLimitSeconds',
    'canSeeTasksResultsBeforeComplete',
    'maxGrade',
    'select',
    'edit',
    'delete',
  ];
  public dataSource: MatTableDataSource<Exercise> = new MatTableDataSource();
  public selectedExercises: Exercise[] = [];
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.fetchExercises();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  fetchExercises() {
    this.exerciseService.exercises().subscribe((exercises) => {
      this.dataSource.data = exercises;

      if (this.exercises) {
        this.selectedExercises = this.exercises;
        this.dataSource.data.forEach((exercise) => {
          exercise.isSelected = this.selectedExercises.some((selected) => selected.id === exercise.id);
        });
      }

    });
  }

  editExercise(element: Exercise) {}

  deleteExercise(element: Exercise) {}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  toggleSelection(element: Exercise, checked: boolean) {
    if (checked) {
      this.selectedExercises.push(element);
    } else {
      this.selectedExercises = this.selectedExercises.filter((exercise) => exercise.id !== element.id);
    }

  }
}
