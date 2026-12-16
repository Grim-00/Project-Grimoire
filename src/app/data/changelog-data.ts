import type { ChangelogEntry } from '../models/changelog-entry'

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    version: '0.1.0',
    title: 'Project Grimoire',

    description:
      'The first public release of Project Grimoire. ' +
      'A interactive collection of adaptable interface components. ',

    added: [
      '108 component presets across 8 categories.',
      'Interactive component previews.',
      'Standalone HTML, CSS, JavaScript and Angular code exports.',
      'Multiple preview environments.',
      'Copyable component color palettes.',
      'Syntax-highlighted source code.',
      'Global preset search.',
      'Direct links to individual component presets.',
    ]
  }
]