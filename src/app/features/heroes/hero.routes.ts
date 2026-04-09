import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    loadComponent: () => import('./pages/hero-list/hero-list').then((m) => m.HeroList),
  },
  {
    path: 'new',
    loadComponent: () => import('./pages/hero-detail/hero-detail').then((m) => m.HeroDetail),
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./pages/hero-detail/hero-detail').then((m) => m.HeroDetail),
  },
];
