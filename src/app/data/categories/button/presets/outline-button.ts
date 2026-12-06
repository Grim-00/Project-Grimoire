import { Component } from '@angular/core'
import { ComponentPreset } from '../../../../models/components/component-preset'

export const OUTLINE_BUTTON_HTML = `
<button type="button" class="outline-button">
  Learn more
</button>
`

export const OUTLINE_BUTTON_CSS = `
.outline-button {
  padding: 11px 23px;
  background: transparent;
  color: #18181b;
  border: 1px solid #18181b;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}

.outline-button:hover {
  background: #f4f4f5;
}

.outline-button:active {
  background: #e4e4e7;
}

.outline-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

const OUTLINE_BUTTON_PREVIEW_CSS = `
:host-context([data-preview-environment="dark"]) .outline-button {
  color: #ffffff;
  border-color: #ffffff;
}

:host-context([data-preview-environment="dark"]) .outline-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

:host-context([data-preview-environment="dark"]) .outline-button:active {
  background: rgba(255, 255, 255, 0.2);
}

:host-context([data-preview-environment="dark"]) .outline-button:focus-visible {
  outline-color: #ffffff;
}
`

@Component({
  selector: 'app-outline-button-preview',
  template: OUTLINE_BUTTON_HTML,
  styles: [OUTLINE_BUTTON_CSS, OUTLINE_BUTTON_PREVIEW_CSS],
})
export class OutlineButtonPreview { }

export const OUTLINE_BUTTON_PRESET: ComponentPreset = {
  id: 'outline-button',
  name: 'Outline Button',
  description: 'A transparent button with a visible border.',
  subcategoryIds: ['essential'],
  html: OUTLINE_BUTTON_HTML,
  css: OUTLINE_BUTTON_CSS,
  previewComponent: OutlineButtonPreview,

  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Text & Border', hex: '#18181B' },
    { name: 'Hover', hex: '#F4F4F5' },
    { name: 'Active', hex: '#E4E4E7' },
    { name: 'Focus', hex: '#71717A' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Text & Border', hex: '#FFFFFF' },
      { name: 'Hover', hex: '#FFFFFF1A' },
      { name: 'Active', hex: '#FFFFFF33' },
      { name: 'Focus', hex: '#FFFFFF' }
    ]
  }
}