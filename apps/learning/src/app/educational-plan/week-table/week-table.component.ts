import { Component, input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCell, MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Day } from '@sitedev/api/plan';

@Component({
  standalone: true,
  selector: 'app-week-table',
  imports: [CommonModule, MatCell, MatTableModule],
  templateUrl: './week-table.component.html',
  styleUrl: './week-table.component.scss',
})
export class WeekTableComponent implements OnInit {
  days = input.required<Day[]>();

  public columns: string[] = ['dayOfWeek', 'lessons'];

  public dataSource: MatTableDataSource<Day> = new MatTableDataSource();

  ngOnInit() {
    this.dataSource.data = this.days();
  }
}
