import { Routes } from '@angular/router';

import { authGuard } from '../../core/auth/auth-guard';

export const postsRoutes: Routes = [
  {
    path: 'feed',
    title: 'Feed | CodeConnect',
    loadComponent: () => import('./pages/feed-page/feed-page').then((m) => m.FeedPage),
  },
  {
    path: 'posts/:id',
    title: 'Detalhes | CodeConnect',
    loadComponent: () =>
      import('./pages/post-details-page/post-details-page').then((m) => m.PostDetailsPage),
  },
  {
    path: 'publicar',
    title: 'Publicar | CodeConnect',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/publish-page/publish-page').then((m) => m.PublishPage),
  },
];
