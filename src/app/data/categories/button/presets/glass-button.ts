import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const GLASS_BUTTON_HTML = `
<button type="button" class="glass-button">
  Discover
</button>
`

export const GLASS_BUTTON_CSS = `
.glass-button {
  padding: 12px 24px;

  background: rgba(23, 21, 45, 0.55);
  color: #ffffff;

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 10px;

  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);

  cursor: pointer;

  transition: background 250ms ease,
              border-color 250ms ease,
              box-shadow 250ms ease;
}

.glass-button:hover {
  background: rgba(23, 21, 45, 0.7);
  border-color: rgba(255, 255, 255, 0.7);

  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
}

.glass-button:active {
  background: rgba(23, 21, 45, 0.8);
}

.glass-button:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .glass-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-glass-button-preview',
  template: GLASS_BUTTON_HTML,
  styles: [GLASS_BUTTON_CSS],
})
export class GlassButtonPreview { }

export const GLASS_BUTTON_PRESET: ComponentPreset = {
  id: 'glass-button',
  name: 'Glass Button',
  description: 'A translucent button with a frosted glass effect.',
  subcategoryIds: ['styled'],
  html: GLASS_BUTTON_HTML,
  css: GLASS_BUTTON_CSS,
  previewComponent: GlassButtonPreview,
  previewEnvironments: [
    {
      id: 'aurora',
      name: 'Aurora',
      background: `
        radial-gradient(
          circle at 30% 30%,
          #a78bfa 0 15%,
          transparent 16%
        ),
        radial-gradient(
          circle at 70% 70%,
          #ec4899 0 20%,
          transparent 21%
        ),
        linear-gradient(
          135deg,
          #312e81,
          #9333ea
        )
      `
    },
    {
      id: 'sunset',
      name: 'Sunset',
      background: `
        linear-gradient(
          135deg,
          #fb923c,
          #db2777,
          #4338ca
        )
      `
    }
  ]
}