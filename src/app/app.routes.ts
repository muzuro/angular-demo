
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/posts/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
  },
  {
    path: 'posts/:id',
    loadComponent: () =>
      import('./features/posts/details/details.component').then(
        (m) => m.DetailsComponent
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
