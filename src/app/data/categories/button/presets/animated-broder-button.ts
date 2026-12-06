import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const ANIMATED_BORDER_BUTTON_HTML = `
<button type="button" class="animated-border-button">
  Explore now
</button>
`

export const ANIMATED_BORDER_BUTTON_CSS = `
.animated-border-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  padding: 12px 24px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 8px;

  cursor: pointer;
}

.animated-border-button::before {
  content: '';
  position: absolute;

  top: 50%;
  left: 50%;

  width: 200%;
  aspect-ratio: 1;

  background: conic-gradient(
    transparent,
    #818cf8,
    #22d3ee,
    transparent 55%,
    #c084fc,
    transparent
  );

  transform: translate(-50%, -50%) rotate(0deg);

  animation: rotate-border 3s linear infinite;

  z-index: -2;
}

.animated-border-button::after {
  content: '';
  position: absolute;
  inset: 2px;

  background: #18181b;
  border-radius: 6px;

  z-index: -1;

  transition: background 200ms ease;
}

.animated-border-button:hover::after {
  background: #27272a;
}

.animated-border-button:active::after {
  background: #3f3f46;
}

.animated-border-button:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 4px;
}

@keyframes rotate-border {
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animated-border-button::before {
    animation: none;
  }

  .animated-border-button::after {
    transition: none;
  }
}
`

@Component({
  selector: 'app-animated-border-button-preview',
  template: ANIMATED_BORDER_BUTTON_HTML,
  styles: [ANIMATED_BORDER_BUTTON_CSS],
})
export class AnimatedBorderButtonPreview {}

export const ANIMATED_BORDER_BUTTON_PRESET: ComponentPreset = {
  id: 'animated-border-button',
  name: 'Animated Border Button',
  description: 'A button with a continuously rotating gradient border.',
  subcategoryIds: ['styled', 'animated'],
  html: ANIMATED_BORDER_BUTTON_HTML,
  css: ANIMATED_BORDER_BUTTON_CSS,
  previewComponent: AnimatedBorderButtonPreview,
  defaultPreviewEnvironmentId: 'dark',
  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Border Gradient Start', hex: '#818CF8' },
    { name: 'Border Gradient Middle', hex: '#22D3EE' },
    { name: 'Border Gradient End', hex: '#C084FC' },
    { name: 'Hover', hex: '#27272A' },
    { name: 'Active', hex: '#3F3F46' },
    { name: 'Focus', hex: '#818CF8' }
  ]
}