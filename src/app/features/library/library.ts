import { Component, computed, signal } from '@angular/core';
import { SearchBar } from '../../shared/components/search-bar/search-bar';
import { ComponentKind } from '../../domain/components/component-kind';
import { COMPONENT_CATEGORIES } from '../../data/component-categories';
import { RouterLink } from '@angular/router';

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

  // protected readonly components: readonly ComponentPreset[] = [
  //   {
  //     id: 'signal-button',
  //     name: 'Signal button',
  //     description: 'A focused action component with a compact, adaptable API.',
  //     category: 'Controls',
  //     framework: 'Angular',
  //     kind: 'button',
  //   },
  //   {
  //     id: 'terminal-hero',
  //     name: 'Terminal hero',
  //     description: 'A command-line inspired entry point for product pages.',
  //     category: 'Sections',
  //     framework: 'Angular',
  //     kind: 'hero',
  //   },
  //   {
  //     id: 'minimal-header',
  //     name: 'Minimal header',
  //     description: 'A restrained navigation shell with room for product actions.',
  //     category: 'Navigation',
  //     framework: 'Angular',
  //     kind: 'header',
  //   },
  //   {
  //     id: 'library-banner',
  //     name: 'Library banner',
  //     description: 'A page introduction with an optional search or filter toolbar.',
  //     category: 'Sections',
  //     framework: 'Angular',
  //     kind: 'banner',
  //   },
  // ];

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
