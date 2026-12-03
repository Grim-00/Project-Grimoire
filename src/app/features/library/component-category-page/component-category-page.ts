import { Component, computed, inject, signal } from '@angular/core'
import { RouterLink, ActivatedRoute, RouterLinkActive } from '@angular/router'
import { ComponentCategory, ComponentCategorySummary } from '../../../models/components/component-category'
import { NgComponentOutlet } from '@angular/common'
import { SyntaxHighlightPipe } from '../../../shared/pipes/syntax-highlight.pipe'
import { CodeViewer } from '../code-viewer/code-viewer'
import { CategoryService } from '../../../services/category.service'
import { toSignal } from '@angular/core/rxjs-interop'
import { catchError, distinctUntilChanged, from, map, of, startWith, switchMap } from 'rxjs'

type CategoryPageState =
  | { status: 'loading' }
  | { status: 'ready'; category: ComponentCategory }
  | { status: 'not-found' }
  | { status: 'error' }
@Component({
  imports: [RouterLink, RouterLinkActive, NgComponentOutlet, CodeViewer],
  selector: 'app-component-category-page',
  styleUrl: './component-category-page.scss',
  templateUrl: './component-category-page.html',
})
export class ComponentCategoryPageComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly categoryService = inject(CategoryService)

  protected readonly categories: readonly ComponentCategorySummary[] = this.categoryService.getCategories()

  protected readonly selectedSubcategory = signal('all')

  protected readonly state = toSignal(
    this.route.data.pipe(
      map(data => data['categoryId'] as string),

      distinctUntilChanged(),

      switchMap(categoryId => {
        this.selectedSubcategory.set('all')

        return from(this.categoryService.getCategory(categoryId)).pipe(
          map((category): CategoryPageState =>
            category
              ? { status: 'ready', category }
              : { status: 'not-found' }
          ),

          startWith<CategoryPageState>({ status: 'loading' }),

          catchError(error => {
            console.error('Failed to load category', error)

            return of<CategoryPageState>({ status: 'error' })
          })
        )
      })
    ),
    {
      initialValue: { status: 'loading' } as CategoryPageState
    }
  )

  protected readonly category = computed<ComponentCategory | undefined>(() => {
    const state = this.state()

    return state.status === 'ready' ? state.category : undefined
  })

  protected readonly filteredPresets = computed(() => {
    const category = this.category()
    const subcategoryId = this.selectedSubcategory()

    if (!category) return []

    if (subcategoryId === 'all') {
      return category.presets
    }

    return category.presets.filter(preset =>
      preset.subcategoryIds?.includes(subcategoryId)
    )
  })

  protected selectSubcategory(id: string): void {
    this.selectedSubcategory.set(id)
  }
}
