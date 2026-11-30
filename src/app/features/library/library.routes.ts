import { Routes } from '@angular/router'
import { COMPONENT_CATEGORIES } from '../../data/component-categories'

const componentCategoryRoutes: Routes = COMPONENT_CATEGORIES.map((category) => ({
  path: category.id,
  title: `${category.name} components — Grimoire`,
  data: {
    categoryId: category.id,
  },
  loadComponent: () =>
    import('./component-category-page/component-category-page').then(
      (module) => module.ComponentCategoryPageComponent,
    ),
}))

export const libraryRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Component library — Grimoire',
    loadComponent: () => import('./library').then((module) => module.LibraryPageComponent),
  },
  ...componentCategoryRoutes,
  {
    path: '**',
    redirectTo: '',
  },
]
