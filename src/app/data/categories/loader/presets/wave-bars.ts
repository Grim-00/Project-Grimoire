import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const WAVE_BARS_HTML = `
<div class="wave-bars" role="status">
  <span class="wave-bars-track" aria-hidden="true">
    <span class="wave-bars-bar"></span>
    <span class="wave-bars-bar"></span>
    <span class="wave-bars-bar"></span>
    <span class="wave-bars-bar"></span>
    <span class="wave-bars-bar"></span>
  </span>

  <span class="wave-bars-label">
    Loading...
  </span>
</div>
`

export const WAVE_BARS_CSS = `
.wave-bars {
  --bar-width: 6px;
  --bar-height: 32px;
  --bar-gap: 5px;
  --bar-radius: 3px;

  --bar-duration: 1.2s;
  --bar-delay: 120ms;
  --bar-min-scale: 0.4;

  --bar-color: #4f46e5;
  --bar-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  font-family: system-ui, sans-serif;
}

.wave-bars-track {
  display: flex;
  align-items: center;
  gap: var(--bar-gap);

  height: var(--bar-height);
}

.wave-bars-bar {
  display: block;

  width: var(--bar-width);
  height: var(--bar-height);

  background: var(--bar-color);

  border-radius: var(--bar-radius);

  transform-origin: center;

  animation:
    wave-bars-animation
    var(--bar-duration)
    ease-in-out
    infinite;
}

.wave-bars-bar:nth-child(2) {
  animation-delay: var(--bar-delay);
}

.wave-bars-bar:nth-child(3) {
  animation-delay: calc(var(--bar-delay) * 2);
}

.wave-bars-bar:nth-child(4) {
  animation-delay: calc(var(--bar-delay) * 3);
}

.wave-bars-bar:nth-child(5) {
  animation-delay: calc(var(--bar-delay) * 4);
}

@keyframes wave-bars-animation {
  0%, 100% {
    transform: scaleY(var(--bar-min-scale));
  }

  50% {
    transform: scaleY(1);
  }
}

/* Accessible loading text */

.wave-bars-label {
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
  .wave-bars-bar {
    animation: none;
  }

  .wave-bars-bar:nth-child(1),
  .wave-bars-bar:nth-child(5) {
    transform: scaleY(0.4);
  }

  .wave-bars-bar:nth-child(2),
  .wave-bars-bar:nth-child(4) {
    transform: scaleY(0.7);
  }

  .wave-bars-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--bar-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .wave-bars-bar {
    background: CanvasText;
    forced-color-adjust: none;
  }
}
`

const WAVE_BARS_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .wave-bars {
    --bar-color: #a5b4fc;
    --bar-label-color: #ffffff;
}
`

@Component({
  selector: 'app-wave-bars-preview',
  standalone: true,
  template: WAVE_BARS_HTML,
  styles: [
    WAVE_BARS_CSS,
    WAVE_BARS_PREVIEW_CSS
  ],
})
export class WaveBarsPreview {}

export const WAVE_BARS_PRESET: ComponentPreset = {
  id: 'wave-bars',
  name: 'Wave Bars',
  description: 'An equalizer-inspired loading indicator with five staggered animated bars.',
  subcategoryIds: ['animated'],

  html: WAVE_BARS_HTML,
  css: WAVE_BARS_CSS,
  previewComponent: WaveBarsPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Bars', hex: '#4F46E5' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Bars', hex: '#A5B4FC' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}