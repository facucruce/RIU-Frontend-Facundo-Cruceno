import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'heroes',
    pathMatch: 'full',
  },
  {
    path: 'heroes',
    loadChildren: () => import('./features/heroes/hero.routes').then((m) => m.routes),
  },
  { path: '**', redirectTo: 'heroes' },
];
