import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const ARROW_BUTTON_HTML = `
<button type="button" class="arrow-button">
  Continue
  <span class="arrow-icon" aria-hidden="true">→</span>
</button>
`

export const ARROW_BUTTON_CSS = `
.arrow-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 12px 24px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  cursor: pointer;
}

.arrow-icon {
  display: inline-block;
  transition: transform 200ms ease;
}

.arrow-button:hover .arrow-icon,
.arrow-button:focus-visible .arrow-icon {
  transform: translateX(6px);
}

.arrow-button:active {
  background: #3f3f46;
}

.arrow-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .arrow-icon {
    transition: none;
  }
}
`

@Component({
  selector: 'app-arrow-button-preview',
  template: ARROW_BUTTON_HTML,
  styles: [ARROW_BUTTON_CSS],
})
export class ArrowButtonPreview {}

export const ARROW_BUTTON_PRESET: ComponentPreset = {
  id: 'arrow-button',
  name: 'Arrow Button',
  description: 'A button with an animated directional arrow.',
  subcategoryIds: ['animated'],
  html: ARROW_BUTTON_HTML,
  css: ARROW_BUTTON_CSS,
  previewComponent: ArrowButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Active', hex: '#3F3F46' },
    { name: 'Focus', hex: '#71717A' }
  ]
}