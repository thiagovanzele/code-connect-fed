import { Routes } from '@angular/router';

import { guestGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'feed' },
  {
    path: '',
    loadComponent: () => import('./core/layout/main-layout/main-layout').then((m) => m.MainLayout),
    loadChildren: () => import('./features/posts/posts.routes').then((m) => m.postsRoutes),
  },
  {
    path: '',
    canActivateChild: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes),
  },
  { path: '**', redirectTo: 'feed' },
];
