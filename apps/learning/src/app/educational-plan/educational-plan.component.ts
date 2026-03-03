import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef, MatHeaderRow, MatHeaderRowDef, MatNoDataRow, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import { Plan, PlanService } from '@sitedev/api/plan';
import { MatTooltip } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { EducationalPlanModalComponent } from './educational-plan-modal/educational-plan-modal.component';

@Component({
  standalone: true,
  selector: 'app-educational-plan',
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
    MatHeaderRow,
    MatRow,
    MatHeaderCellDef,
    MatIcon,
    MatHeaderRowDef,
    MatRowDef,
    MatNoDataRow,
  ],
  templateUrl: './educational-plan.component.html',
  styleUrl: './educational-plan.component.scss',
})
export class EducationalPlanComponent implements OnInit {
  private readonly dialog = inject(MatDialog);
  public columns: string[] = ['name', 'description', 'numberOfWeeks', 'edit', 'delete'];
  public dataSource: MatTableDataSource<Plan> = new MatTableDataSource();
  private planService = inject(PlanService);

  ngOnInit() {
    this.fetchPlans();
  }

  fetchPlans() {
    this.planService.plans().subscribe((plans) => {
      this.dataSource.data = plans;
    });
  }

  edit(plan: Plan) {
    const dialogRef = this.dialog.open(EducationalPlanModalComponent, {
      data: plan,
      width: '-webkit-fill-available',
      maxWidth: '90vw',
    });

    dialogRef.afterClosed().subscribe((updatedPlan) => {
      if (updatedPlan) {
        this.planService.update(updatedPlan).subscribe(() => {
          this.fetchPlans();
        });
      }
    });
  }

  delete(plan: Plan) {
    this.planService.delete(plan.id!).subscribe(() => {
      this.fetchPlans();
    });
  }

  addEduPlan() {
    const dialogRef = this.dialog.open(EducationalPlanModalComponent,
      {
        width: '-webkit-fill-available',
        maxWidth: '90vw',
      });

    dialogRef.afterClosed().subscribe((plan) => {
      if (plan) {
        delete plan.id;
        this.planService.create(plan).subscribe(() => {
          this.fetchPlans();
        });
      }
    });
  }
}
