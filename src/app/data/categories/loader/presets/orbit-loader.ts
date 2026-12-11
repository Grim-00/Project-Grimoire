import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const ORBIT_LOADER_HTML = `
<div class="orbit-loader" role="status">
  <span
    class="orbit-loader-track"
    aria-hidden="true"
  ></span>

  <span class="orbit-loader-label">
    Loading...
  </span>
</div>
`

export const ORBIT_LOADER_CSS = `
.orbit-loader {
  --orbit-size: 48px;
  --orbit-dot-size: 10px;
  --orbit-duration: 1.6s;

  --orbit-track-color: #c7d2fe;
  --orbit-primary-color: #4f46e5;
  --orbit-secondary-color: #818cf8;
  --orbit-label-color: #18181b;

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: calc(12px + var(--orbit-dot-size) / 2);

  font-family: system-ui, sans-serif;
}

.orbit-loader-track {
  position: relative;

  box-sizing: border-box;

  display: block;

  width: var(--orbit-size);
  height: var(--orbit-size);

  border: 1px solid var(--orbit-track-color);
  border-radius: 50%;

  animation:
    orbit-loader-rotate
    var(--orbit-duration)
    linear
    infinite;
}

/* Shared dot properties */

.orbit-loader-track::before,
.orbit-loader-track::after {
  content: '';

  position: absolute;
  left: 50%;

  width: var(--orbit-dot-size);
  height: var(--orbit-dot-size);

  border-radius: 50%;

  transform: translate(-50%, -50%);
}

/* Primary satellite */

.orbit-loader-track::before {
  top: 0;

  background: var(--orbit-primary-color);
}

/* Secondary satellite */

.orbit-loader-track::after {
  top: 100%;

  background: var(--orbit-secondary-color);
}

@keyframes orbit-loader-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* Accessible loading text */

.orbit-loader-label {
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
  .orbit-loader-track {
    animation: none;
  }

  .orbit-loader-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--orbit-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .orbit-loader-track {
    border-color: GrayText;
  }

  .orbit-loader-track::before {
    background: CanvasText;
    forced-color-adjust: none;
  }

  .orbit-loader-track::after {
    background: Highlight;
    forced-color-adjust: none;
  }
}
`

const ORBIT_LOADER_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;
}

:host-context([data-preview-environment="dark"])
  .orbit-loader {
    --orbit-track-color: #3f3f46;
    --orbit-primary-color: #a5b4fc;
    --orbit-secondary-color: #6366f1;
    --orbit-label-color: #ffffff;
}
`

@Component({
  selector: 'app-orbit-loader-preview',
  standalone: true,
  template: ORBIT_LOADER_HTML,
  styles: [
    ORBIT_LOADER_CSS,
    ORBIT_LOADER_PREVIEW_CSS
  ],
})
export class OrbitLoaderPreview {}

export const ORBIT_LOADER_PRESET: ComponentPreset = {
  id: 'orbit-loader',
  name: 'Orbit Loader',
  description: 'An orbital loading indicator with two satellites rotating around a circular track.',
  subcategoryIds: ['animated'],

  html: ORBIT_LOADER_HTML,
  css: ORBIT_LOADER_CSS,
  previewComponent: OrbitLoaderPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Track', hex: '#C7D2FE' },
    { name: 'Primary Satellite', hex: '#4F46E5' },
    { name: 'Secondary Satellite', hex: '#818CF8' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Track', hex: '#3F3F46' },
      { name: 'Primary Satellite', hex: '#A5B4FC' },
      { name: 'Secondary Satellite', hex: '#6366F1' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}