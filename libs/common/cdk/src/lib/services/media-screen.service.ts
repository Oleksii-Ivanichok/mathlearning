import { Injectable, inject } from '@angular/core';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { map, Observable } from 'rxjs';

export enum CommonMediaQueries {
  XS = 0,
  SM = 540,
  MD = 720,
  LG = 960,
  XL = 1140,
  XXL = 1320,
}

@Injectable({
  providedIn: 'root'
})
export class MediaScreenService {
  private readonly breakpointObserver = inject(BreakpointObserver)

  get isMobile$(): Observable<boolean> {
    return this.mediaMatcher(CommonMediaQueries.SM);
  }

  mediaMatcher(breakpoint: CommonMediaQueries | number): Observable<boolean> {
    return this.breakpointObserver
      .observe(`(max-width: ${breakpoint}px)`)
      .pipe(
        map(({ matches }: BreakpointState) => matches)
      );
  }

  isMatched(breakpoint: CommonMediaQueries | number): boolean {
    return this.breakpointObserver
      .isMatched(`(min-width: ${breakpoint}px)`);
  }
}
