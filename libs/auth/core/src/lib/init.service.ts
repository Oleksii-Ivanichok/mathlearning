import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, of, switchMap, tap } from 'rxjs';
import { LOCAL_STORAGE } from '@ng-web-apis/common';
import { AuthService } from './auth.service';
import { InitState } from './models/init.model';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';

@Injectable({
  providedIn: 'root'
})
export class InitService {
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);
  private localStorage = inject(LOCAL_STORAGE);
  private authService = inject(AuthService);

  private readonly tokenKey = this.environmentProvider.headers['token'];

  private state = signal<InitState>({
    isInitiated: false
  });

  public isInitiated = computed(() => this.state().isInitiated);

  public init(): Observable<boolean> {
    const token = this.localStorage.getItem(this.tokenKey);
    return of(token).pipe(
      switchMap((token) =>
        token?.length
          ? this.authService.isTokenValid(token)
          : of(false)
      ),
      switchMap((valid) =>
        valid
          ? this.authService.info().pipe(map(() => valid))
          : of(false)
      ),
      tap((valid) => valid && this.updateState(token))
    );
  }

  private updateState(token: string | null) {
    !token && this.localStorage.removeItem(this.tokenKey);
    this.state.update((state): InitState => ({ ...state, isInitiated: true }));
  }
}
