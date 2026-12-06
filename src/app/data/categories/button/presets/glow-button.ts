import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const GLOW_BUTTON_HTML = `
<button type="button" class="glow-button">
  Explore now
</button>
`

export const GLOW_BUTTON_CSS = `
.glow-button {
  padding: 12px 24px;

  background: #17152d;
  color: #e0e7ff;

  border: 1px solid #818cf8;
  border-radius: 8px;

  box-shadow:
    0 0 8px rgba(99, 102, 241, 0.4),
    0 0 20px rgba(99, 102, 241, 0.2);

  cursor: pointer;

  transition: box-shadow 250ms ease,
              background 250ms ease;
}

.glow-button:hover {
  background: #25224a;

  box-shadow:
    0 0 12px rgba(99, 102, 241, 0.8),
    0 0 30px rgba(99, 102, 241, 0.5);
}

.glow-button:active {
  background: #312e81;
}

.glow-button:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .glow-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-glow-button-preview',
  template: GLOW_BUTTON_HTML,
  styles: [GLOW_BUTTON_CSS],
})
export class GlowButtonPreview {}

export const GLOW_BUTTON_PRESET: ComponentPreset = {
  id: 'glow-button',
  name: 'Glow Button',
  description: 'A luminous button with a soft neon glow.',
  subcategoryIds: ['styled'],
  html: GLOW_BUTTON_HTML,
  css: GLOW_BUTTON_CSS,
  previewComponent: GlowButtonPreview,

  defaultPreviewEnvironmentId: 'dark',
  previewColors: [
    { name: 'Background', hex: '#17152D' },
    { name: 'Text', hex: '#E0E7FF' },
    { name: 'Border & Focus', hex: '#818CF8' },
    { name: 'Glow', hex: '#6366F166' },
    { name: 'Hover', hex: '#25224A' },
    { name: 'Hover Glow', hex: '#6366F1CC' },
    { name: 'Active', hex: '#312E81' }
  ]
}