import { Component, computed, signal } from '@angular/core';
import { SearchBar } from '../../shared/components/search-bar/search-bar';
import { ComponentKind } from '../../models/components/component-kind';
import { RouterLink } from '@angular/router';
import { COMPONENT_CATEGORIES } from '../../data/category-catalog';

interface ComponentPreset {
  readonly category: string;
  readonly description: string;
  readonly framework: string;
  readonly id: string;
  readonly kind: ComponentKind;
  readonly name: string;
}

@Component({
  imports: [SearchBar, RouterLink],
  selector: 'app-library',
  styleUrl: './library.scss',
  templateUrl: './library.html',
})
export class LibraryPageComponent {
  protected readonly query = signal('');

  protected readonly categories = COMPONENT_CATEGORIES

  protected readonly filteredComponents = computed(() => {
    const normalizedQuery = this.query().trim().toLocaleLowerCase();

    if (!normalizedQuery) {
      return this.categories;
    }

    return this.categories.filter((category) =>
      [category.name, category.kind, category.description]
        .join(' ')
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  });

  protected updateQuery(query: string): void {
    this.query.set(query);
  }

  protected scrollToComponentIndex(element: HTMLElement): void {
    element.focus({ preventScroll: true });
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
