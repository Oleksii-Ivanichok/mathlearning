import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Class, SchoolService } from '@sitedev/api/school';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CreateClassModalComponent } from './create-class-modal/create-class-modal.component';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';
import { EditClassModalComponent } from 'learning/app/school/edit-class-modal/edit-class-modal.component';

@Component({
  standalone: true,
  selector: 'app-school',
  imports: [
    CommonModule,
    MatButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatTable,
    MatIconButton,
    MatTooltip,
    MatIcon,
    MatTooltip,
    MatIcon,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatNoDataRow,
    MatHeaderCellDef,
  ],
  templateUrl: './school.component.html',
  styleUrl: './school.component.scss',
})
export class SchoolComponent {
  private schoolService = inject(SchoolService);
  private readonly dialog = inject(MatDialog);
  public classDataSource: MatTableDataSource<Class> = new MatTableDataSource();
  public classColumns: string[] = ['name', 'edit', 'delete'];

  school$ = this.schoolService.school();

  constructor() {
    this.schoolService.getClasses().subscribe((classes) => {
      this.classDataSource.data = classes;
    });
  }

  addClass() {
    const dialogRef = this.dialog.open(CreateClassModalComponent);

    dialogRef.afterClosed().subscribe((result: { className: string }) => {
      if (result) {
        this.schoolService.createClass(result?.className).subscribe(() => {
          this.schoolService.getClasses().subscribe((classes) => {
            this.classDataSource.data = classes;
          });
        });
      }
    });
  }

  deleteClass(element: Class) {
    this.schoolService.deleteClass(element.id).subscribe(() => {
      this.schoolService.getClasses().subscribe((classes) => {
        this.classDataSource.data = classes;
      });
    });
  }

  editClass(schoolClass: Class) {
    const dialogRef = this.dialog.open(EditClassModalComponent, {
      data: schoolClass,
      minWidth: '400px',
    });
  }
}
