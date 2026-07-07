import { Routes } from '@angular/router';

/**
 * Lazy-loaded routes for the {Module} feature.
 * Add your feature routes here following the same lazy-loading pattern.
 */
export const MODULE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/{module}-home.component').then(m => m.{Module}HomeComponent),
  },
];
