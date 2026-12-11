import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const DUAL_RING_HTML = `
<div class="dual-ring-loader" role="status">
  <span
    class="dual-ring-visual"
    aria-hidden="true"
  ></span>

  <span class="dual-ring-label">
    Loading...
  </span>
</div>
`

export const DUAL_RING_CSS = `
.dual-ring-loader {
  --ring-size: 48px;
  --ring-thickness: 3px;
  --ring-gap: 4px;

  --ring-outer-duration: 1200ms;
  --ring-inner-duration: 800ms;

  --ring-outer-color: #4f46e5;
  --ring-inner-color: #818cf8;
  --ring-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  font-family: system-ui, sans-serif;
}

.dual-ring-visual {
  position: relative;

  display: block;

  width: var(--ring-size);
  height: var(--ring-size);
}

/* Shared ring properties */

.dual-ring-visual::before,
.dual-ring-visual::after {
  content: '';

  position: absolute;

  box-sizing: border-box;

  border: var(--ring-thickness) solid transparent;
  border-radius: 50%;
}

/* Outer ring */

.dual-ring-visual::before {
  inset: 0;

  border-top-color: var(--ring-outer-color);
  border-bottom-color: var(--ring-outer-color);

  animation:
    dual-ring-rotate
    var(--ring-outer-duration)
    linear
    infinite;
}

/* Inner ring */

.dual-ring-visual::after {
  inset: calc(
    var(--ring-thickness) + var(--ring-gap)
  );

  border-left-color: var(--ring-inner-color);
  border-right-color: var(--ring-inner-color);

  animation:
    dual-ring-rotate
    var(--ring-inner-duration)
    linear
    infinite
    reverse;
}

@keyframes dual-ring-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* Accessible loading text */

.dual-ring-label {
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
  .dual-ring-visual::before,
  .dual-ring-visual::after {
    animation: none;
  }

  .dual-ring-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--ring-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .dual-ring-visual::before,
  .dual-ring-visual::after {
    forced-color-adjust: none;
  }

  .dual-ring-visual::before {
    border-top-color: CanvasText;
    border-bottom-color: CanvasText;
  }

  .dual-ring-visual::after {
    border-left-color: Highlight;
    border-right-color: Highlight;
  }
}
`

const DUAL_RING_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .dual-ring-loader {
    --ring-outer-color: #a5b4fc;
    --ring-inner-color: #6366f1;
    --ring-label-color: #ffffff;
}
`

@Component({
  selector: 'app-dual-ring-preview',
  standalone: true,
  template: DUAL_RING_HTML,
  styles: [
    DUAL_RING_CSS,
    DUAL_RING_PREVIEW_CSS
  ],
})
export class DualRingPreview {}

export const DUAL_RING_PRESET: ComponentPreset = {
  id: 'dual-ring',
  name: 'Dual Ring',
  description: 'Two concentric loading rings rotating in opposite directions with independent animation speeds.',
  subcategoryIds: ['essential'],

  html: DUAL_RING_HTML,
  css: DUAL_RING_CSS,
  previewComponent: DualRingPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Outer Ring', hex: '#4F46E5' },
    { name: 'Inner Ring', hex: '#818CF8' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Outer Ring', hex: '#A5B4FC' },
      { name: 'Inner Ring', hex: '#6366F1' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}