import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  Input,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';
import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, Observable, takeUntil } from 'rxjs';
import { MathjaxModule } from 'mathjax-angular';
import { ActiveSectionService } from '../../active-section.service';
import { GraphicsComponent } from '../../../graphics.component';
import { SolutionForm, TaskForm } from '@sitedev/api/task';
import { MatDividerModule } from '@angular/material/divider';
import { OnDestroyService } from '@sitedev/common/cdk';
import {
  MatExpansionModule,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [
    CdkTextareaAutosize,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatExpansionModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule,
    MathjaxModule,
    GraphicsComponent
  ],
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
  providers: [OnDestroyService]
})
export class SectionComponent implements OnInit {
  @ViewChild('input') inputRef!: ElementRef<HTMLTextAreaElement>;
  @Input() form!: FormGroup<SolutionForm>;
  @Input() index: number = 0;

  // latex = input<string>('');
  // latexFix = computed(() => this.latex().replace(/\n\n/g, '<br>'))

  private exerciseService = inject(ActiveSectionService);
  private onDestroyService = inject(OnDestroyService);

  isView = false;
  isRefresh = true;

  get definition(): string {
    return this.form.controls.definition.value || '';
  }

  get latex(): string {
    return this.form.controls.latex.value || '';
  }

  get output(): string {
    return this.form.controls.output.value || '';
  }

  get mathjax(): string {
    return this.latex.replace(/\n\n/g, '<br>');
  }

  get isPlot(): boolean {
    return Boolean(this.latex.toLowerCase().includes('plot'));
  }

  constructor() {}

  setActiveInput(): void {
    this.exerciseService.activateSection(this.form.controls.definition, this.inputRef, this.index);
  }

  ngOnInit() {
    this.form.controls.latex.valueChanges
      .pipe(takeUntil(this.onDestroyService))
      .subscribe(() => {
        this.isView = true;
        this.isRefresh = true;
        setTimeout(() => this.isRefresh = false, 10);
      });
  }
}
