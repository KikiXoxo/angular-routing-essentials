import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Products } from './products/products';
import { Settings } from './settings/settings';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
  },
  {
    path: 'products',
    component: Products,
  },
  {
    path: 'settings',
    component: Settings,
  },
];
