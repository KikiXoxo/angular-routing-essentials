import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { authGuard } from './auth-guard';
import { pageResolver } from './data.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'products',
    loadComponent: () => import('./products/products').then((c) => c.Products),
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings').then((c) => c.Settings),
    children: [
      {
        path: 'profile',
        loadComponent: () => import('./settings/profile/profile').then((c) => c.Profile),
      },
    ],
    canActivate: [authGuard],
  },
  {
    path: 'pages/:pageId', // This route param must match the input name in the Page component ie pageId
    loadComponent: () => import('./page/page').then((c) => c.Page),
    resolve: {
      page: pageResolver,
    },
  },
  {
    path: 'old-pages/:pageId',
    redirectTo: (route) => `pages/${route.params['pageId']}`, // 'route' is 'old-pages/:pageId'
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((c) => c.NotFound),
  },
];
