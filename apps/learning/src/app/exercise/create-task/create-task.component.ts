import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { MatCell, MatCellDef, MatColumnDef } from '@angular/material/table';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatFormField, MatHint, MatInput, MatLabel } from '@angular/material/input';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatOption } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { TasksDbService } from '@sitedev/api/tasks-db';
import { forkJoin, map } from 'rxjs';
import { SEARCH_FILTERS } from '../tasks-modal/tasks-modal.constants';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [
    CommonModule,
    MatButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatDialogClose,
    MatInput,
    MatLabel,
    MatFormField,
    MatHint,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatOption,
    FormsModule,
  ],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.scss',
})
export class CreateTaskComponent implements OnInit {
  private tasksDbService = inject(TasksDbService);

  protected readonly searchFiltersList = SEARCH_FILTERS;
  public searchFilters: {
    key: string;
    options: string[];
    selectedValue: string;
  }[] = [];

  public taskForm: FormGroup = new FormGroup({
    taskName: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    const filterRequests = this.searchFiltersList.map((filter) => {
      return this.tasksDbService.searchTask(filter.key).pipe(
        map((options) => ({
          key: filter.key,
          options: options,
          selectedValue: '',
        })),
      );
    });

    forkJoin(filterRequests).subscribe((results) => {
      this.searchFilters = results;
    });
  }

  getTaskCode(): string {
    const taskCodeValues = this.searchFilters.map(
      (filter) => filter.selectedValue,
    );
    return taskCodeValues.join('-');
  }

  paramsFilled() {
    return this.searchFilters.every((filter) => filter.selectedValue);
  }
}
