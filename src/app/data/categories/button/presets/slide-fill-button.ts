import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const SLIDE_FILL_BUTTON_HTML = `
<button type="button" class="slide-fill-button">
  Hover me
</button>
`

export const SLIDE_FILL_BUTTON_CSS = `
.slide-fill-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  padding: 12px 24px;

  background: transparent;
  color: #18181b;

  border: 1px solid #18181b;
  border-radius: 6px;

  cursor: pointer;
  transition: color 250ms ease;
}

.slide-fill-button::before {
  content: '';
  position: absolute;
  inset: 0;

  background: #18181b;

  transform: translateX(-101%);
  transition: transform 250ms ease;

  z-index: -1;
}

.slide-fill-button:hover,
.slide-fill-button:focus-visible {
  color: #ffffff;
}

.slide-fill-button:hover::before,
.slide-fill-button:focus-visible::before {
  transform: translateX(0);
}

.slide-fill-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .slide-fill-button,
  .slide-fill-button::before {
    transition: none;
  }
}
`

@Component({
  selector: 'app-slide-fill-button-preview',
  template: SLIDE_FILL_BUTTON_HTML,
  styles: [SLIDE_FILL_BUTTON_CSS],
})
export class SlideFillButtonPreview {}

export const SLIDE_FILL_BUTTON_PRESET: ComponentPreset = {
  id: 'slide-fill-button',
  name: 'Slide Fill Button',
  description: 'A button with a sliding background animation.',
  subcategoryIds: ['animated'],
  html: SLIDE_FILL_BUTTON_HTML,
  css: SLIDE_FILL_BUTTON_CSS,
  previewComponent: SlideFillButtonPreview,
  previewColors: [
    { name: 'Text & Border', hex: '#18181B' },
    { name: 'Hover Fill', hex: '#18181B' },
    { name: 'Hover Text', hex: '#FFFFFF' },
    { name: 'Focus', hex: '#71717A' }
  ]
}