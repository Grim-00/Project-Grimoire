import { Component, computed, input, output, signal } from '@angular/core';

type SearchBarAppearance = 'default' | 'terminal';

@Component({
  imports: [],
  selector: 'app-search-bar',
  styleUrl: './search-bar.scss',
  templateUrl: './search-bar.html',
})
export class SearchBar {
  readonly appearance = input<SearchBarAppearance>('default');
  readonly placeholder = input('Search components');
  readonly query = input('');
  readonly queryChange = output<string>();
  readonly searchSubmitted = output<string>();
  readonly caretPosition = signal(0);
  readonly selectionEnd = signal(0);
  readonly isFocused = signal(false);

  protected updateQuery(event: Event): void {
    const query = event.target instanceof HTMLInputElement ? event.target.value : '';

    this.queryChange.emit(query);
  }

  protected submitSearch(event: SubmitEvent): void {
    event.preventDefault();
    this.searchSubmitted.emit(this.query());
  }
  readonly beforeCursor = computed(() =>
    this.query().slice(0, this.caretPosition()),
  );

  readonly afterCursor = computed(() =>
    this.query().slice(this.caretPosition()),
  );

  readonly showCursor = computed(() =>
    this.isFocused() &&
    this.caretPosition() === this.selectionEnd(),
  );

  syncCaret(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.caretPosition.set(input.selectionStart ?? 0);
    this.selectionEnd.set(input.selectionEnd ?? 0);
  }
}
