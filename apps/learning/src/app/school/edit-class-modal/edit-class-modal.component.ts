import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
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
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';
import { Profile, ProfileService, Role } from '@sitedev/api/profile';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { Class } from '@sitedev/api/school';
import { AccountService } from '@sitedev/api/account';
import { AddStudentModalComponent } from '../add-student-modal/add-student-modal.component';

@Component({
  standalone: true,
  selector: 'app-edit-class-modal',
  imports: [
    CommonModule,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatTable,
    MatTooltip,
    MatIconButton,
    MatRow,
    MatHeaderCellDef,
    MatIcon,
    MatHeaderRowDef,
    MatNoDataRow,
    MatRowDef,
    MatDialogTitle,
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
  ],
  templateUrl: './edit-class-modal.component.html',
  styleUrl: './edit-class-modal.component.scss',
})
export class EditClassModalComponent {
  private readonly dialog = inject(MatDialog);
  private accountService = inject(AccountService);
  private profileService = inject(ProfileService);
  public displayedColumns: string[] = ['name', 'remove'];
  schoolClass = inject<Class>(MAT_DIALOG_DATA);
  public classDataSource: MatTableDataSource<Profile> = new MatTableDataSource(
    this.schoolClass.students,
  );

  removeStudent(element: Profile) {}

  addStudent() {
    const dialogRef = this.dialog.open(AddStudentModalComponent);

    dialogRef.afterClosed().subscribe((result) => {
      this.accountService.createAccount(result).subscribe(() => {
        this.profileService.create({ email: result.email, role: Role.Student }).subscribe(()=>{

        });
      });
    });
  }
}
