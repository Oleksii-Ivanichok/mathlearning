import { Component, input } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-label-value',
  imports: [],
  templateUrl: './label-value.component.html',
  styleUrl: './label-value.component.scss',
})
export class LabelValueComponent {
  label = input<string>();
  value = input<string | number | boolean | null | undefined>();

}
