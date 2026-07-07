import { Routes } from '@angular/router';
import { moduleGuard } from '@pivot-platform/ui-core';

/**
 * Root routes — the {Module} feature is lazy-loaded and gated by moduleGuard.
 * Replace '{module}' with your module technical ID (e.g. 'collaboratif', 'pilotage').
 */
export const routes: Routes = [
  {
    path: '',
    canActivate: [moduleGuard('{module}')],
    loadChildren: () =>
      import('./features/{module}/{module}.routes').then(m => m.MODULE_ROUTES),
  },
];
