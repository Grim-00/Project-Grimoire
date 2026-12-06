import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const GRADIENT_BUTTON_HTML = `
<button type="button" class="gradient-button">
  Get started
</button>
`

export const GRADIENT_BUTTON_CSS = `
.gradient-button {
  padding: 12px 24px;
  background: linear-gradient(
    110deg,
    #4f46e5,
    #be185d,
    #4f46e5
  );
  background-size: 200% 100%;
  background-position: left center;

  color: #ffffff;
  font-weight: 600;

  border: none;
  border-radius: 8px;
  cursor: pointer;

  transition: background-position 400ms ease,
              transform 150ms ease;
}

.gradient-button:hover {
  background-position: right center;
}

.gradient-button:active {
  transform: scale(0.96);
}

.gradient-button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .gradient-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-gradient-button-preview',
  template: GRADIENT_BUTTON_HTML,
  styles: [GRADIENT_BUTTON_CSS],
})
export class GradientButtonPreview { }

export const GRADIENT_BUTTON_PRESET: ComponentPreset = {
  id: 'gradient-button',
  name: 'Gradient Button',
  description: 'A colorful button with a smooth gradient transition.',
  subcategoryIds: ['styled', 'animated'],
  html: GRADIENT_BUTTON_HTML,
  css: GRADIENT_BUTTON_CSS,
  previewComponent: GradientButtonPreview,

  previewColors: [
    { name: 'Gradient Start', hex: '#4F46E5' },
    { name: 'Gradient End', hex: '#BE185D' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}