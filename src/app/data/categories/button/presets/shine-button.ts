import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const SHINE_BUTTON_HTML = `
<button type="button" class="shine-button">
  Get started
</button>
`

export const SHINE_BUTTON_CSS = `
.shine-button {
  position: relative;
  overflow: hidden;

  padding: 12px 24px;

  background: #4f46e5;
  color: #ffffff;

  font-weight: 500;

  border: none;
  border-radius: 6px;

  cursor: pointer;
}

.shine-button::after {
  content: '';
  position: absolute;

  top: -50%;
  left: -70%;

  width: 35%;
  height: 200%;

  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.4),
    transparent
  );

  transform: rotate(25deg);
  transition: left 600ms ease;

  pointer-events: none;
}

.shine-button:hover::after,
.shine-button:focus-visible::after {
  left: 135%;
}

.shine-button:active {
  background: #4338ca;
}

.shine-button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .shine-button::after {
    display: none;
  }
}
`

@Component({
  selector: 'app-shine-button-preview',
  template: SHINE_BUTTON_HTML,
  styles: [SHINE_BUTTON_CSS],
})
export class ShineButtonPreview {}

export const SHINE_BUTTON_PRESET: ComponentPreset = {
  id: 'shine-button',
  name: 'Shine Button',
  description: 'A button with a sweeping light reflection.',
  subcategoryIds: ['styled', 'animated'],
  html: SHINE_BUTTON_HTML,
  css: SHINE_BUTTON_CSS,
  previewComponent: ShineButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#4F46E5' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Shine', hex: '#FFFFFF66' },
    { name: 'Active', hex: '#4338CA' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}