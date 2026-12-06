import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const SCALE_BUTTON_HTML = `
<button type="button" class="scale-button">
  Hover me
</button>
`

export const SCALE_BUTTON_CSS = `
.scale-button {
  padding: 12px 24px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  cursor: pointer;

  transition: transform 200ms ease,
              box-shadow 200ms ease;
}

.scale-button:hover {
  transform: scale(1.08);

  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
}

.scale-button:active {
  transform: scale(0.94);
  box-shadow: none;
}

.scale-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .scale-button {
    transition: none;
  }

  .scale-button:hover,
  .scale-button:active {
    transform: none;
  }
}
`

@Component({
  selector: 'app-scale-button-preview',
  template: SCALE_BUTTON_HTML,
  styles: [SCALE_BUTTON_CSS],
})
export class ScaleButtonPreview {}

export const SCALE_BUTTON_PRESET: ComponentPreset = {
  id: 'scale-button',
  name: 'Scale Button',
  description: 'A button with smooth scaling and pressing effects.',
  subcategoryIds: ['animated'],
  html: SCALE_BUTTON_HTML,
  css: SCALE_BUTTON_CSS,
  previewComponent: ScaleButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Focus', hex: '#71717A' }
  ]
}