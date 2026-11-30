import { Component, computed, inject } from '@angular/core'
import { RouterLink, ActivatedRoute, RouterLinkActive } from '@angular/router'
import { COMPONENT_CATEGORIES } from '../../../data/component-categories'
import { ComponentCategory } from '../../../domain/components/component-category'
import { NgComponentOutlet } from '@angular/common'
import { SyntaxHighlightPipe } from '../../../shared/pipes/syntax-highlight.pipe'
import { CodeViewer } from '../code-viewer/code-viewer'

@Component({
  imports: [RouterLink, RouterLinkActive, NgComponentOutlet, SyntaxHighlightPipe, CodeViewer],
  selector: 'app-component-category-page',
  styleUrl: './component-category-page.scss',
  templateUrl: './component-category-page.html',
})
export class ComponentCategoryPageComponent {
  private readonly route = inject(ActivatedRoute)
  protected readonly categories: readonly ComponentCategory[] = COMPONENT_CATEGORIES

  protected readonly category = computed(() => {
    const categoryId = this.route.snapshot.data['categoryId']

    return COMPONENT_CATEGORIES.find((category) => category.id === categoryId)
  })
}
