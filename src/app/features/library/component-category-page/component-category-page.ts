import { afterNextRender, Component, computed, effect, ElementRef, inject, Injector, signal } from '@angular/core'
import { RouterLink, ActivatedRoute, RouterLinkActive } from '@angular/router'
import { ComponentCategory, ComponentCategorySummary } from '../../../models/components/component-category'
import { CodeViewer } from '../code-viewer/code-viewer'
import { CategoryService } from '../../../services/category.service'
import { toSignal } from '@angular/core/rxjs-interop'
import { catchError, distinctUntilChanged, from, map, of, startWith, switchMap } from 'rxjs'
import { ComponentPreview } from '../component-preview/component-preview'
import { PresetSearchService } from '../../../services/preset-search.service'
import { PresetSearchEntry } from '../../../models/components/preset-search-entry'

type CategoryPageState =
  | { status: 'loading' }
  | { status: 'ready'; category: ComponentCategory }
  | { status: 'not-found' }
  | { status: 'error' }
@Component({
  imports: [RouterLink, RouterLinkActive, ComponentPreview, CodeViewer],
  selector: 'app-component-category-page',
  styleUrl: './component-category-page.scss',
  templateUrl: './component-category-page.html',
})
export class ComponentCategoryPageComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly categoryService = inject(CategoryService)
  private readonly presetSearchService = inject(PresetSearchService)
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)
  private readonly injector = inject(Injector)

  protected readonly categories: readonly ComponentCategorySummary[] = this.categoryService.getCategories()

  protected readonly selectedSubcategory = signal('all')

  protected readonly searchQuery = signal('')

  protected readonly isSearching = computed(() => this.searchQuery().trim().length > 0)

  protected readonly searchResults = computed(() => this.presetSearchService.search(this.searchQuery()))

  private readonly fragment = toSignal(this.route.fragment, { initialValue: this.route.snapshot.fragment })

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

  constructor() {

    effect(onCleanup => {
      const category = this.category()
      const fragment = this.fragment()
      if (!category || !fragment) return

      const exists = category.presets.some(
        preset => preset.id === fragment
      )

      if (!exists) return

      const renderRef = this.revealPreset(fragment)

      onCleanup(() => {
        renderRef.destroy()
      })
    })
  }

  protected selectSubcategory(id: string): void {
    this.selectedSubcategory.set(id)
  }

  protected clearSearch(): void {
    this.searchQuery.set('')
  }

  protected onSearchResultClick(result: PresetSearchEntry, event: MouseEvent): void {
    if (event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (this.category()?.id === result.categoryId && this.fragment() === result.id) {
      this.revealPreset(result.id)
    }
  }

  private revealPreset(presetId: string) {
    this.selectedSubcategory.set('all')

    return afterNextRender(() => {
      const element = this.host.nativeElement.querySelector<HTMLElement>('#' + CSS.escape(presetId))

      if (!element) return

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      element.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start'
      })

      element.focus({
        preventScroll: true
      })

      if (!reducedMotion) {
        element.animate(
          [
            {
              boxShadow: '0 0 0 3px #6366f199'
            },
            {
              boxShadow: '0 0 0 3px #6366f100'
            }
          ],
          {
            duration: 1800,
            easing: 'ease-out'
          }
        )
      }
    }, {
      injector: this.injector
    })
  }

  protected scrollToTop(): void {
    window.scrollTo({
      top: 120,
      behavior: 'smooth'
    })
  }
}
