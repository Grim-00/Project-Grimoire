import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const CIRCULAR_SPINNER_HTML = `
<div class="circular-spinner" role="status">
  <span
    class="circular-spinner-ring"
    aria-hidden="true"
  ></span>

  <span class="circular-spinner-label">
    Loading...
  </span>
</div>
`

export const CIRCULAR_SPINNER_CSS = `
.circular-spinner {
  --spinner-size: 42px;
  --spinner-thickness: 4px;
  --spinner-duration: 800ms;

  --spinner-color: #4f46e5;
  --spinner-track: #e0e7ff;
  --spinner-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  font-family: system-ui, sans-serif;
}

.circular-spinner-ring {
  box-sizing: border-box;

  width: var(--spinner-size);
  height: var(--spinner-size);

  border: var(--spinner-thickness) solid var(--spinner-track);
  border-top-color: var(--spinner-color);
  border-radius: 50%;

  animation:
    circular-spinner-rotate
    var(--spinner-duration)
    linear
    infinite;
}

@keyframes circular-spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* Accessible loading text */

.circular-spinner-label {
  position: absolute;

  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;

  overflow: hidden;
  clip-path: inset(50%);

  white-space: nowrap;
}

/* Reduced motion */

@media (prefers-reduced-motion: reduce) {
  .circular-spinner-ring {
    animation: none;
  }

  .circular-spinner-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--spinner-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .circular-spinner-ring {
    border-color: GrayText;
    border-top-color: Highlight;
  }
}
`

const CIRCULAR_SPINNER_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .circular-spinner {
    --spinner-color: #a5b4fc;
    --spinner-track: #312e81;
    --spinner-label-color: #ffffff;
}
`

@Component({
  selector: 'app-circular-spinner-preview',
  standalone: true,
  template: CIRCULAR_SPINNER_HTML,
  styles: [
    CIRCULAR_SPINNER_CSS,
    CIRCULAR_SPINNER_PREVIEW_CSS
  ],
})
export class CircularSpinnerPreview {}

export const CIRCULAR_SPINNER_PRESET: ComponentPreset = {
  id: 'circular-spinner',
  name: 'Circular Spinner',
  description: 'A classic circular loading indicator with customizable size, thickness and rotation speed.',
  subcategoryIds: ['essential'],

  html: CIRCULAR_SPINNER_HTML,
  css: CIRCULAR_SPINNER_CSS,
  previewComponent: CircularSpinnerPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Spinner', hex: '#4F46E5' },
    { name: 'Track', hex: '#E0E7FF' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Spinner', hex: '#A5B4FC' },
      { name: 'Track', hex: '#312E81' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}