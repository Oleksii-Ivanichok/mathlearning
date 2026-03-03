import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogActions, MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable, MatTableDataSource
} from '@angular/material/table';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { TaskListItem, TasksDbService } from '@sitedev/api/tasks-db';
import { MatSelectModule } from '@angular/material/select';
import { SEARCH_FILTERS } from './tasks-modal.constants';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-tasks-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogTitle,
    MatDialogContent,
    MatButton,
    MatDialogActions,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatCellDef,
    MatHeaderCellDef,
    MatIcon,
    MatIconButton,
    MatTooltip,
    MatDialogClose,
    MatFormField,
    MatInput,
    MatLabel,
    MatNoDataRow,
    MatPaginator,
    MatSelectModule,
  ],
  templateUrl: './tasks-modal.component.html',
  styleUrl: './tasks-modal.component.scss',
})
export class TasksModalComponent implements OnInit, AfterViewInit {
  readonly dialogRef = inject(MatDialogRef<TasksModalComponent>);
  protected readonly searchFiltersList = SEARCH_FILTERS;
  public searchFilters: {
    key: string;
    options: string[];
    selectedValue: string;
  }[] = [];
  private tasksDbService = inject(TasksDbService);
  data = inject<TaskListItem[]>(MAT_DIALOG_DATA);
  dataSource = new MatTableDataSource(this.data);
  displayedColumns: string[] = ['id', 'task', 'taskTitle', 'load', 'delete'];
  searchIndex = 0;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit() {
    this.tasksDbService.searchTask('language').subscribe((languages) => {
      this.searchFilters.push({
        key: 'language',
        options: languages,
        selectedValue: '',
      });
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  getNextFilters(value: string, index: number) {
    this.searchFilters[index].selectedValue = value;
    if (value) {
      index++;
    }
    this.searchIndex = index;
    if (index === this.searchFiltersList.length) {
      return;
    }

    this.searchFilters = this.searchFilters.slice(0, index);
    const filters = this.generateFilters();
    this.getTasksByFilters(filters);

    this.tasksDbService
      .searchTask(this.searchFiltersList[index].key, filters)
      .subscribe((filters) => {
        this.searchFilters.push({
          key: this.searchFiltersList[index].key,
          options: filters,
          selectedValue: '',
        });
      });
  }

  generateFilters(): { [key: string]: string } {
    const selectedFiltersArr = this.searchFilters
      .filter((filter) => filter.selectedValue)
      .map((filter) => ({ key: filter.key, value: filter.selectedValue }));

    const filtersObject: { [key: string]: string } = {};

    selectedFiltersArr.forEach(({ key, value }) => {
      filtersObject[key] = value;
    });

    return filtersObject;
  }

  getTasksByFilters(filters: { [key: string]: string }) {
    this.tasksDbService.getTaskByFilters(filters).subscribe((tasks) => {
      this.dataSource.data = tasks;
    });
  }

  deleteTask(element: TaskListItem) {
    this.tasksDbService.deleteTask(element.id).subscribe(() => {
      this.data = this.data.filter((task) => task.id !== element.id);
      this.dataSource.data = this.data;
    });
  }

  loadTask(element: TaskListItem) {
    this.dialogRef.close(element);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
