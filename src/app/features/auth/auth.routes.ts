import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'login',
    title: 'Login | CodeConnect',
    loadComponent: () => import('./pages/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'cadastro',
    title: 'Cadastro | CodeConnect',
    loadComponent: () => import('./pages/signup-page/signup-page').then((m) => m.SignupPage),
  },
];
