import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { CommonMediaQueries, MediaScreenService } from '@sitedev/common/cdk';
import { AuthService } from '@sitedev/auth/core';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption } from '@angular/material/autocomplete';
import { MatSelect } from '@angular/material/select';


@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatMenuModule,
    MatFormField,
    MatOption,
    MatSelect,
    MatLabel,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent implements OnInit {
  @ViewChild(MatSidenav) matSidenav!: MatSidenav;

  public authService = inject(AuthService);

  public language = 'ua';

  isMobile = true;
  isCollapsed = true;

  constructor(private mediaScreenService: MediaScreenService) {}

  ngOnInit() {
    this.isMobile = this.mediaScreenService.isMatched(CommonMediaQueries.SM);
  }

  toggleMenu() {
    if (this.isMobile) {
      this.matSidenav.toggle();
      this.isCollapsed = false;
    } else {
      this.matSidenav.open();
      this.isCollapsed = !this.isCollapsed;
    }
  }
}
