import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const FLIP_SQUARE_HTML = `
<div class="flip-square-loader" role="status">
  <span
    class="flip-square-visual"
    aria-hidden="true"
  ></span>

  <span class="flip-square-label">
    Loading...
  </span>
</div>
`

export const FLIP_SQUARE_CSS = `
.flip-square-loader {
  --flip-size: 30px;
  --flip-radius: 3px;
  --flip-duration: 1.8s;
  --flip-perspective: 120px;

  --flip-color: #4f46e5;
  --flip-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  font-family: system-ui, sans-serif;
}

.flip-square-visual {
  display: block;

  width: var(--flip-size);
  height: var(--flip-size);

  background: var(--flip-color);

  border-radius: var(--flip-radius);

  transform-origin: center;
  backface-visibility: visible;

  animation:
    flip-square-animation
    var(--flip-duration)
    ease-in-out
    infinite;
}

@keyframes flip-square-animation {
  0% {
    transform:
      perspective(var(--flip-perspective))
      rotateY(0deg)
      rotateX(0deg);
  }

  50% {
    transform:
      perspective(var(--flip-perspective))
      rotateY(180deg)
      rotateX(0deg);
  }

  100% {
    transform:
      perspective(var(--flip-perspective))
      rotateY(180deg)
      rotateX(180deg);
  }
}

/* Accessible loading text */

.flip-square-label {
  position: absolute;

  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;

  overflow: hidden;
  clip-path: inset(50%);

  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .flip-square-visual {
    animation: none;
  }

  .flip-square-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--flip-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .flip-square-visual {
    background: CanvasText;
    forced-color-adjust: none;
  }
}
`

const FLIP_SQUARE_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .flip-square-loader {
    --flip-color: #a5b4fc;
    --flip-label-color: #ffffff;
}
`

@Component({
  selector: 'app-flip-square-preview',
  standalone: true,
  template: FLIP_SQUARE_HTML,
  styles: [
    FLIP_SQUARE_CSS,
    FLIP_SQUARE_PREVIEW_CSS
  ],
})
export class FlipSquarePreview {}

export const FLIP_SQUARE_PRESET: ComponentPreset = {
  id: 'flip-square',
  name: 'Flip Square',
  description: 'A geometric loading indicator with alternating three-dimensional rotations and configurable perspective.',
  subcategoryIds: ['animated'],

  html: FLIP_SQUARE_HTML,
  css: FLIP_SQUARE_CSS,
  previewComponent: FlipSquarePreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Square', hex: '#4F46E5' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Square', hex: '#A5B4FC' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}