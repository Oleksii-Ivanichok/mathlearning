import { ResolveFn, Route } from '@angular/router';
import { loadRemoteModule } from '@nx/angular/mf';
import { ShellComponent } from './shell/shell.component';
import { isAuthenticatedInGuard, isAuthenticatedOutGuard } from '@sitedev/core/guards';
import { HomeComponent } from './home/home.component';
import { Exercise, ExerciseService } from '@sitedev/api/exercise';
import { inject } from '@angular/core';
import { ExerciseComponent } from './exercise/exercise.component';
import { AccountComponent } from './account/account.component';
import { SchoolComponent } from './school/school.component';
import { EducationalPlanComponent } from 'learning/app/educational-plan/educational-plan.component';

const exerciseResolver: ResolveFn<Exercise> = (route, state) => {
  const id = route.paramMap.get('id');
  return inject(ExerciseService).exercise(2);
};

export const appRoutes: Route[] = [
  {
    path: '',
    canActivate: [isAuthenticatedInGuard()],
    component: ShellComponent,
    children: [
      {
        path: '',
        title: 'Home page',
        component: HomeComponent
      },
      {
        path: 'account',
        title: 'Account',
        component: AccountComponent
      },
      {
        path: 'task',
        title: 'Task',
        component: ExerciseComponent,
        // resolve: { exercise: exerciseResolver },
        // children: [
        //   { path: ':id', component: RemoteEntryComponent, resolve: { exercise: exerciseResolver } }
        // ]
      },
      // {
      //   path: 'exercise',
      //   title: 'Exercise',
      //   component: ExerciseComponent,
      //   // resolve: { exercise: exerciseResolver },
      //   // children: [
      //   //   { path: ':id', component: RemoteEntryComponent, resolve: { exercise: exerciseResolver } }
      //   // ]
      // },
      {
        path: 'school',
        title: 'School',
        component: SchoolComponent
      },
      {
        path: 'education-plans',
        title: 'Education Plan',
        component: EducationalPlanComponent
      },
      {
        path: 'mathpar',
        title: 'MathPar',
        loadChildren: () =>
          loadRemoteModule('mathpar', './Routes').then((m) => m.remoteRoutes)
      }
    ]
  },
  {
    path: 'auth',
    canActivate: [isAuthenticatedOutGuard()],
    loadComponent: () =>
      import('@sitedev/auth/common').then((m) => m.AuthComponent)
  }
  // {
  //   path: '',
  //   redirectTo: 'auth',
  //   pathMatch: 'full',
  // },
  // {
  //   path: '**',
  //   component: PageNotFoundComponent
  // }
];
