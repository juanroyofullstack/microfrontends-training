import { Route } from '@angular/router';
import { loadRemote } from '@module-federation/enhanced/runtime';

export const appRoutes: Route[] = [
  {
    path: 'tasklist',
    outlet: 'left',
    loadChildren: () =>
      loadRemote<typeof import('tasklist/Routes')>('tasklist/Routes').then(
        (m) => m!.remoteRoutes,
      ),
  },
  {
    path: 'designer',
    outlet: 'center',
    loadChildren: () =>
      loadRemote<typeof import('designer/Routes')>('designer/Routes').then(
        (m) => m!.remoteRoutes,
      ),
  },
  {
    path: 'metadata',
    outlet: 'right',
    loadChildren: () =>
      loadRemote<typeof import('metadata/Routes')>('metadata/Routes').then(
        (m) => m!.remoteRoutes,
      ),
  },
];
