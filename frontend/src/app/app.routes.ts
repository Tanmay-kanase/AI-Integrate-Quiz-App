import { Routes } from '@angular/router';

import { AboutComponent } from './pages/about/about.component';
import { HomeComponent } from './pages/home/home.component';
import { Dashboard } from './pages/dashboard/dashboard';
import { Signup } from './pages/signup/signup';
import { SigninComponent } from './pages/signin/signin.component';
import { Layout } from './shared/layout/layout';
import { ProfileComponent } from './pages/profile/profile.component';
import { CreateQuizComponent } from './pages/Quiz/createQuiz/createQuiz';
import { QuizComponent } from './pages/Quiz/quiz/quiz.component';
import { AppLoading } from './shared/app-loading/app-loading';

import { authGuard } from './guards/auth-guard';
import { redirectGuard } from './guards/redirect-guard';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      // Public landing page
      {
        path: '',
        component: HomeComponent,
        canActivate: [redirectGuard],
      },

      // Protected dashboard
      {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard],
      },

      {
        path: 'about',
        component: AboutComponent,
      },
      {
        path: 'signin',
        component: SigninComponent,
        canActivate: [redirectGuard],
      },
      {
        path: 'signup',
        component: Signup,
        canActivate: [redirectGuard],
      },
      {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [authGuard],
      },

      {
        path: 'create-quiz',
        component: CreateQuizComponent,
        canActivate: [authGuard],
      },
      {
        path: 'add-questions',
        loadComponent: () =>
          import('./pages/Quiz/questions/add-questions').then(
            (m) => m.AddQuestionsComponent,
          ),
        canActivate: [authGuard],
      },
      {
        path: 'loading',
        component: AppLoading,
      },
      {
        path: 'coding-assessment',
        loadComponent: () =>
          import('./pages/coding-assessment/coding-assessment').then(
            (m) => m.CodingAssessment,
          ),
      },
    ],
  },
  {
    path: 'quiz',
    component: QuizComponent,
    canActivate: [authGuard],
  },

  {
    path: '**',
    redirectTo: '',
  },
];
