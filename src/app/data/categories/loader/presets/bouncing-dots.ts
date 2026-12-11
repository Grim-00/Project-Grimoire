import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const BOUNCING_DOTS_HTML = `
<div class="bouncing-dots" role="status">
  <span class="bouncing-dots-track" aria-hidden="true">
    <span class="bouncing-dots-dot"></span>
    <span class="bouncing-dots-dot"></span>
    <span class="bouncing-dots-dot"></span>
  </span>

  <span class="bouncing-dots-label">
    Loading...
  </span>
</div>
`

export const BOUNCING_DOTS_CSS = `
.bouncing-dots {
  --dot-size: 10px;
  --dot-gap: 8px;
  --dot-distance: 10px;

  --dot-duration: 1.2s;
  --dot-delay: 150ms;

  --dot-color: #4f46e5;
  --dot-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  font-family: system-ui, sans-serif;
}

.bouncing-dots-track {
  display: flex;
  align-items: flex-end;
  gap: var(--dot-gap);

  height: calc(var(--dot-size) + var(--dot-distance));
}

.bouncing-dots-dot {
  display: block;

  width: var(--dot-size);
  height: var(--dot-size);

  background: var(--dot-color);

  border-radius: 50%;

  animation:
    bouncing-dots-bounce
    var(--dot-duration)
    ease-in-out
    infinite;
}

.bouncing-dots-dot:nth-child(2) {
  animation-delay: var(--dot-delay);
}

.bouncing-dots-dot:nth-child(3) {
  animation-delay: calc(var(--dot-delay) * 2);
}

@keyframes bouncing-dots-bounce {
  0%, 60%, 100% {
    transform: translateY(0);
  }

  30% {
    transform: translateY(
      calc(-1 * var(--dot-distance))
    );
  }
}

/* Accessible loading text */

.bouncing-dots-label {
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
  .bouncing-dots-dot {
    animation: none;
  }

  .bouncing-dots-track {
    height: var(--dot-size);
  }

  .bouncing-dots-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--dot-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .bouncing-dots-dot {
    background: CanvasText;
    forced-color-adjust: none;
  }
}
`

const BOUNCING_DOTS_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .bouncing-dots {
    --dot-color: #a5b4fc;
    --dot-label-color: #ffffff;
}
`

@Component({
  selector: 'app-bouncing-dots-preview',
  standalone: true,
  template: BOUNCING_DOTS_HTML,
  styles: [
    BOUNCING_DOTS_CSS,
    BOUNCING_DOTS_PREVIEW_CSS
  ],
})
export class BouncingDotsPreview {}

export const BOUNCING_DOTS_PRESET: ComponentPreset = {
  id: 'bouncing-dots',
  name: 'Bouncing Dots',
  description: 'A lightweight loading indicator with three animated dots and staggered animation delays.',
  subcategoryIds: ['essential'],

  html: BOUNCING_DOTS_HTML,
  css: BOUNCING_DOTS_CSS,
  previewComponent: BouncingDotsPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Dots', hex: '#4F46E5' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Dots', hex: '#A5B4FC' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}