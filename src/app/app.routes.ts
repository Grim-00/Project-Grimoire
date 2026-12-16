import { Routes } from '@angular/router'
import { HomePageComponent } from './features/home/home-page/home-page'

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'library',
    loadChildren: () =>
      import('./features/library/library.routes').then((module) => module.libraryRoutes),
  },
  {
    path: 'changelog',
    loadComponent: () => import('./features/changelog/changelog-page/changelog-page').then(module => module.ChangelogPage)
  },
  {
    path: '**',
    redirectTo: '',
  },
]
