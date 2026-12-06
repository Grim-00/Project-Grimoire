import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const THREE_D_BUTTON_HTML = `
<button type="button" class="three-d-button">
  Press me
</button>
`

export const THREE_D_BUTTON_CSS = `
.three-d-button {
  padding: 12px 26px;

  background: #2563eb;
  color: #ffffff;

  font-weight: 600;

  border: none;
  border-radius: 8px;

  box-shadow: 0 6px 0 #1e40af;

  cursor: pointer;

  transition: transform 100ms ease,
              box-shadow 100ms ease,
              background 150ms ease;
}

.three-d-button:hover {
  background: #1d4ed8;
}

.three-d-button:active {
  transform: translateY(6px);
  box-shadow: 0 0 0 #1e40af;
}

.three-d-button:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 5px;
}

@media (prefers-reduced-motion: reduce) {
  .three-d-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-three-d-button-preview',
  template: THREE_D_BUTTON_HTML,
  styles: [THREE_D_BUTTON_CSS],
})
export class ThreeDButtonPreview {}

export const THREE_D_BUTTON_PRESET: ComponentPreset = {
  id: 'three-d-button',
  name: '3D Button',
  description: 'A tactile button with a physical pressing effect.',
  subcategoryIds: ['styled', 'animated'],
  html: THREE_D_BUTTON_HTML,
  css: THREE_D_BUTTON_CSS,
  previewComponent: ThreeDButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#2563EB' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Shadow', hex: '#1E40AF' },
    { name: 'Hover', hex: '#1D4ED8' },
    { name: 'Focus', hex: '#2563EB' }
  ]
}