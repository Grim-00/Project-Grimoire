import { Component, computed, input } from '@angular/core';
import { ChangelogChangeGroup, ChangelogEntry } from '../../../models/changelog-entry';

@Component({
  imports: [],
  selector: 'app-changelog-entry',
  styleUrl: './changelog-entry.scss',
  templateUrl: './changelog-entry.html',
})
export class ChangelogEntryComponent {
  readonly entry = input.required<ChangelogEntry>()
  readonly latest = input(false)

  protected readonly changeGroups = computed(() => {
    const entry = this.entry()

    const groups: ChangelogChangeGroup[] = [
      {
        id: 'added',
        label: 'Added',
        symbol: '+',
        items: entry.added ?? []
      },
      {
        id: 'changed',
        label: 'Changed',
        symbol: '~',
        items: entry.changed ?? []
      },
      {
        id: 'fixed',
        label: 'Fixed',
        symbol: '✓',
        items: entry.fixed ?? []
      },
      {
        id: 'removed',
        label: 'Removed',
        symbol: '−',
        items: entry.removed ?? []
      }
    ]

    return groups.filter(group => group.items.length > 0)
  })
}
