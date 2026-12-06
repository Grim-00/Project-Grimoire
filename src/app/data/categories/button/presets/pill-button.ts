import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const PILL_BUTTON_HTML = `
<button type="button" class="pill-button">
  Get started
</button>
`

export const PILL_BUTTON_CSS = `
.pill-button {
  padding: 12px 30px;

  background: #18181b;
  color: #ffffff;

  font-weight: 500;

  border: none;
  border-radius: 9999px;

  cursor: pointer;

  transition: background 150ms ease,
              transform 150ms ease,
              box-shadow 150ms ease;
}

.pill-button:hover {
  background: #3f3f46;
  transform: translateY(-2px);

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.pill-button:active {
  transform: translateY(0);
  box-shadow: none;
}

.pill-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .pill-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-pill-button-preview',
  template: PILL_BUTTON_HTML,
  styles: [PILL_BUTTON_CSS],
})
export class PillButtonPreview {}

export const PILL_BUTTON_PRESET: ComponentPreset = {
  id: 'pill-button',
  name: 'Pill Button',
  description: 'A fully rounded button with a minimal appearance.',
  subcategoryIds: ['styled'],
  html: PILL_BUTTON_HTML,
  css: PILL_BUTTON_CSS,
  previewComponent: PillButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Hover', hex: '#3F3F46' },
    { name: 'Focus', hex: '#71717A' }
  ]
}