import { Component, inject, Input } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { Toolbox } from './toolbox.model';
import { mockToolboxes } from './toolbox.mock';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MathjaxModule } from 'mathjax-angular';
import { ActiveSectionService } from '../active-section.service';

@Component({
  selector: 'app-toolbox',
  standalone: true,
  imports: [
    MatExpansionModule,
    MatButtonModule,
    MatTooltipModule,
    MathjaxModule
  ],
  templateUrl: './toolbox.component.html',
  styleUrl: './toolbox.component.scss'
})
export class ToolboxComponent {
  @Input() toolboxes?: Toolbox[] = mockToolboxes;

  private exerciseService = inject(ActiveSectionService);

  click(expression: string, moveBack?: number) {
    this.exerciseService.insertText(expression, moveBack);
  }
}
