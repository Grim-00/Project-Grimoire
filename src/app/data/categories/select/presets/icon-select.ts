import {
  Component,
  ElementRef,
  Injector,
  inject
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'

import {
  AdvancedSelectState,
  buildAdvancedSelectHtml,
  ADVANCED_SELECT_CSS,
  ADVANCED_SELECT_JS,
  ADVANCED_SELECT_PREVIEW_HTML,
  ADVANCED_SELECT_PREVIEW_CSS,
  ADVANCED_SELECT_COLORS,
  ADVANCED_SELECT_DARK_COLORS
} from './advanced-select-shared'

import type {
  AdvancedSelectConfig
} from './advanced-select-shared'

const ICON_SELECT_CONFIG: AdvancedSelectConfig = {
  label: 'Appearance',
  name: 'appearance',
  placeholder: 'Select appearance',
  defaultValue: 'system',

  groups: [
    {
      options: [
        {
          value: 'light',
          label: 'Light',
          description: 'Light appearance',

          icon: `
            M12 2v2
            M12 20v2
            M2 12h2
            M20 12h2
            M4.93 4.93l1.42 1.42
            M17.65 17.65l1.42 1.42
            M19.07 4.93l-1.42 1.42
            M6.35 17.65l-1.42 1.42
            M12 8
            a4 4 0 1 0 0 8
            a4 4 0 1 0 0-8
          `
        },
        {
          value: 'dark',
          label: 'Dark',
          description: 'Dark appearance',

          icon: `
            M20.9 13.35A9 9 0 0 1
            10.65 3.1
            9 9 0 1 0 20.9 13.35Z
          `
        },
        {
          value: 'system',
          label: 'System',
          description: 'Match your device settings',

          icon: `
            M5 3h14
            a2 2 0 0 1 2 2
            v12
            a2 2 0 0 1-2 2
            H5
            a2 2 0 0 1-2-2
            V5
            a2 2 0 0 1 2-2Z
            M12 19v3
            M8 22h8
          `
        }
      ]
    }
  ]
}

export const ICON_SELECT_HTML =
  buildAdvancedSelectHtml(ICON_SELECT_CONFIG)

export const ICON_SELECT_CSS =
  ADVANCED_SELECT_CSS

export const ICON_SELECT_JS =
  ADVANCED_SELECT_JS

@Component({
  selector: 'app-icon-select-preview',
  standalone: true,
  template: ADVANCED_SELECT_PREVIEW_HTML,
  styles: [
    ADVANCED_SELECT_CSS,
    ADVANCED_SELECT_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'state.onDocumentClick($event)'
  }
})
export class IconSelectPreview {
  protected readonly state = new AdvancedSelectState(
    ICON_SELECT_CONFIG,
    inject<ElementRef<HTMLElement>>(ElementRef),
    inject(Injector)
  )
}

export const ICON_SELECT_PRESET: ComponentPreset = {
  id: 'icon-select',
  name: 'Icon Select',
  description: 'A customizable select with SVG icons, descriptive options and keyboard navigation.',
  subcategoryIds: ['advanced'],

  html: ICON_SELECT_HTML,
  css: ICON_SELECT_CSS,
  javascript: ICON_SELECT_JS,
  previewComponent: IconSelectPreview,

  previewMinHeight: 420,

  previewColors: ADVANCED_SELECT_COLORS,

  previewColorOverrides: {
    dark: ADVANCED_SELECT_DARK_COLORS
  }
}