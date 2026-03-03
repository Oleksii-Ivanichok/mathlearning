import { EMPTY, Observable, Subject } from 'rxjs';
import { computed, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { Process, ProcessState, ProcessStatus } from './process.model';

export abstract class ProcessBase<T, V> {
  public process$ = new Subject<Partial<Process<T, V>>>();
  public error$ = new Subject<any>();

  protected abstract processed$: Observable<any>;

  private state = signal<ProcessState>({
    status: ProcessStatus.Pending
  });

  public status = computed(() => this.state().status);

  protected init() {
    this.processed$
      .pipe(takeUntilDestroyed())
      .subscribe(() =>
        this.state.update((state): ProcessState => ({ ...state, status: ProcessStatus.Success }))
      );

    this.process$
      .pipe(takeUntilDestroyed())
      .subscribe(() =>
        this.state.update((state): ProcessState => ({ ...state, status: ProcessStatus.Processing }))
      );
    this.error$
      .pipe(takeUntilDestroyed())
      .subscribe(() =>
        this.state.update((state): ProcessState => ({ ...state, status: ProcessStatus.Error }))
      );
  }

  protected handleError(type: string = 'Request') {
    return (error: HttpErrorResponse): Observable<never> => {
      console.error(`${type} failed: ${error.message}`);
      this.error$.next(error);
      return EMPTY;
    };
  }
}
