import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const PULSE_LOADER_HTML = `
<div class="pulse-loader" role="status">
  <span
    class="pulse-loader-circle"
    aria-hidden="true"
  ></span>

  <span class="pulse-loader-label">
    Loading...
  </span>
</div>
`

export const PULSE_LOADER_CSS = `
.pulse-loader {
  --pulse-size: 32px;
  --pulse-duration: 1.4s;
  --pulse-min-scale: 0.75;
  --pulse-max-scale: 1.2;
  --pulse-min-opacity: 0.5;

  --pulse-color: #4f46e5;
  --pulse-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  font-family: system-ui, sans-serif;
}

.pulse-loader-circle {
  display: block;

  width: var(--pulse-size);
  height: var(--pulse-size);

  background: var(--pulse-color);

  border-radius: 50%;

  animation:
    pulse-loader-animation
    var(--pulse-duration)
    ease-in-out
    infinite;
}

@keyframes pulse-loader-animation {
  0%, 100% {
    transform: scale(var(--pulse-min-scale));
    opacity: var(--pulse-min-opacity);
  }

  50% {
    transform: scale(var(--pulse-max-scale));
    opacity: 1;
  }
}

/* Accessible loading text */

.pulse-loader-label {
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
  .pulse-loader-circle {
    animation: none;
  }

  .pulse-loader-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--pulse-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .pulse-loader-circle {
    background: CanvasText;
    forced-color-adjust: none;
  }
}
`

const PULSE_LOADER_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .pulse-loader {
    --pulse-color: #a5b4fc;
    --pulse-label-color: #ffffff;
}
`

@Component({
  selector: 'app-pulse-loader-preview',
  standalone: true,
  template: PULSE_LOADER_HTML,
  styles: [
    PULSE_LOADER_CSS,
    PULSE_LOADER_PREVIEW_CSS
  ],
})
export class PulseLoaderPreview {}

export const PULSE_LOADER_PRESET: ComponentPreset = {
  id: 'pulse-loader',
  name: 'Pulse Loader',
  description: 'A minimal pulsing loading indicator with customizable scale, opacity and animation speed.',
  subcategoryIds: ['animated'],

  html: PULSE_LOADER_HTML,
  css: PULSE_LOADER_CSS,
  previewComponent: PulseLoaderPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Pulse', hex: '#4F46E5' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Pulse', hex: '#A5B4FC' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}