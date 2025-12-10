import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Products } from './products/products';
import { Settings } from './settings/settings';
import { Page } from './page/page';
import { NotFound } from './not-found/not-found';
import { Profile } from './settings/profile/profile';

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
    component: Products,
  },
  {
    path: 'settings',
    component: Settings,
    children: [
      {
        path: 'profile',
        component: Profile,
      },
    ],
  },
  {
    path: 'pages/:pageId', // This route param must match the input name in the Page component ie pageId
    component: Page,
  },
  {
    path: 'old-pages/:pageId',
    redirectTo: (route) => {
      return `pages/${route.params['pageId']}`;
    }, // 'route' is 'old-pages/:pageId'
  },
  {
    path: '**',
    component: NotFound,
  },
];
