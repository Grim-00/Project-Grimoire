import { Routes } from '@angular/router'

export const routes: Routes = [
  {
    path: '',
    title: 'Grimoire — A living component library',
    loadComponent: () =>
      import('./features/home/home-page/home-page').then((module) => module.HomePageComponent),
  },
  {
    path: 'library',
    loadChildren: () =>
      import('./features/library/library.routes').then((module) => module.libraryRoutes),
  },
  {
    path: '**',
    redirectTo: '',
  },
]
