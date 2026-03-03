import { computed, inject, Injectable, signal } from '@angular/core';
import { AUTH_PROVIDER } from './providers/auth.provider';
import { Account, AuthState, Credential, Registration } from './models/auth.model';
import { map, Observable, switchMap, tap } from 'rxjs';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';
import { LOCAL_STORAGE } from '@ng-web-apis/common';
import { Router } from '@angular/router';
import { AvailabilityService } from '@sitedev/common/cdk';

@Injectable({
  providedIn: 'root'
})
export class AuthService implements AvailabilityService {
  private router = inject(Router);
  private authProvider = inject(AUTH_PROVIDER);
  private localStorage = inject(LOCAL_STORAGE);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  private readonly tokenKey = this.environmentProvider.headers['token'];

  private state = signal<AuthState>({
    token: undefined,
    account: undefined
  });

  public token = computed(() => this.state().token);
  public account = computed(() => this.state().account);

  public isAvailable = this.isEmailAvailable;

  public login(credential: Credential): Observable<Registration> {
    return this.authProvider.login(credential).pipe(
      tap(({ token }) =>
        this.updateToken(token)
      ),
      switchMap((token) => this.info().pipe(
        map((account): Registration => ({authentication: token, ...account}))
      )),
      tap(() => this.router.navigate(['/']))
    );
  }

  public restore(email: { email: string }): Observable<void> {
    return this.authProvider.restore(email);
  }

  public signup(credential: Credential): Observable<Registration> {
    return this.authProvider.signup(credential).pipe(
      tap(({ authentication, ...account }) => {
        this.updateToken(authentication.token);
        this.updateAccount(account);
      }),
      tap(() => this.router.navigate(['/']))
    );
  }

  public info(): Observable<Account> {
    return this.authProvider.info().pipe(
      tap((account) => this.updateAccount(account))
    );
  }

  public isTokenValid(token: string): Observable<boolean> {
    return this.authProvider.isTokenValid(token).pipe(
      map(({ valid }) => valid),
      tap((valid) => valid && this.updateToken(token))
    );
  }

  public isEmailAvailable(email: string): Observable<boolean> {
    return this.authProvider.isEmailAvailable(email).pipe(
      map(({ available }) => available)
    );
  }

  public logout(): void {
    this.updateToken();
    this.updateAccount();
    this.router.navigate(['auth']);
  }

  private updateToken(token?: string): void {
    this.state.update((state): AuthState => ({ ...state, token }));
    if (token) {
      this.localStorage.setItem(this.tokenKey, token);
    } else {
      this.localStorage.removeItem(this.tokenKey);
    }
  }

  private updateAccount(account?: Account): void {
    this.state.update((state): AuthState => ({ ...state, account }));
  }
}
