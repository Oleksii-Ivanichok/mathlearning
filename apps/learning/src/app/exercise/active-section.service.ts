import { computed, ElementRef, Injectable, signal } from '@angular/core';
import { FormControl } from '@angular/forms';

interface ActiveSection {
  control: FormControl<string> | null | undefined;
  input: ElementRef<HTMLTextAreaElement> | null | undefined;
  index: number;
}

@Injectable({
  providedIn: 'root'
})
export class ActiveSectionService {
  private section = signal<ActiveSection>({
    control: undefined,
    input: undefined,
    index: 0,
  });

  public control = computed(() => this.section().control);
  public input = computed(() => this.section().input);
  public index = computed(() => this.section().index);

  public activateSection(control: FormControl, input: ElementRef<HTMLTextAreaElement>, index: number): void {
    this.section.update((state): ActiveSection => ({ ...state, control, input, index }));
  }

  public insertText(expression: string, moveBack?: number): void {
    console.log('expression', expression);
    if (!this.control() || !this.input()) {
      return;
    }

    const control = this.control()!;
    const input = this.input()!.nativeElement;

    const cursorPosition = input.selectionStart;
    const newCursorPosition = moveBack
      ? cursorPosition + expression.length - moveBack
      : undefined;

    const currentValue = control.value || "";
    const newValue = currentValue.slice(0, cursorPosition) + expression + currentValue.slice(cursorPosition);
    control.setValue(newValue);

    if (newCursorPosition !== undefined) {
      input.setSelectionRange(newCursorPosition, newCursorPosition);
    }
    input.focus();
  }
}
