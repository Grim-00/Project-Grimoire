import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const LINEAR_LOADER_HTML = `
<div class="linear-loader">
  <div
    class="linear-loader-track"
    role="progressbar"
    aria-label="Loading"
  >
    <span
      class="linear-loader-fill"
      aria-hidden="true"
    ></span>
  </div>

  <span class="linear-loader-label" aria-hidden="true">
    Loading...
  </span>
</div>
`

export const LINEAR_LOADER_CSS = `
.linear-loader {
  --linear-width: 280px;
  --linear-height: 6px;
  --linear-fill-width: 40%;
  --linear-duration: 1.4s;

  --linear-color: #4f46e5;
  --linear-track-color: #e0e7ff;
  --linear-label-color: #18181b;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  width: 100%;
  max-width: var(--linear-width);

  font-family: system-ui, sans-serif;
}

.linear-loader-track {
  position: relative;

  width: 100%;
  height: var(--linear-height);

  overflow: hidden;

  background: var(--linear-track-color);

  border-radius: 999px;
}

.linear-loader-fill {
  position: absolute;
  top: 0;
  left: 0;

  width: var(--linear-fill-width);
  height: 100%;

  background: var(--linear-color);

  border-radius: inherit;

  animation:
    linear-loader-slide
    var(--linear-duration)
    ease-in-out
    infinite;
}

@keyframes linear-loader-slide {
  from {
    left: 0;
    transform: translateX(-100%);
  }

  to {
    left: 100%;
    transform: translateX(0);
  }
}

.linear-loader-label {
  display: none;

  color: var(--linear-label-color);
  font-size: 0.75rem;
}

@media (prefers-reduced-motion: reduce) {
  .linear-loader-fill {
    animation: none;

    left: 50%;
    transform: translateX(-50%);
  }

  .linear-loader-label {
    display: block;
  }
}

@media (forced-colors: active) {
  .linear-loader-track {
    background: GrayText;
    forced-color-adjust: none;
  }

  .linear-loader-fill {
    background: Highlight;
    forced-color-adjust: none;
  }
}
`

const LINEAR_LOADER_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;

  width: min(100%, 280px);
}

:host-context([data-preview-environment="dark"])
  .linear-loader {
    --linear-color: #a5b4fc;
    --linear-track-color: #312e81;
    --linear-label-color: #ffffff;
}
`

@Component({
  selector: 'app-linear-loader-preview',
  standalone: true,
  template: LINEAR_LOADER_HTML,
  styles: [
    LINEAR_LOADER_CSS,
    LINEAR_LOADER_PREVIEW_CSS
  ],
})
export class LinearLoaderPreview {}

export const LINEAR_LOADER_PRESET: ComponentPreset = {
  id: 'linear-loader',
  name: 'Linear Loader',
  description: 'An indeterminate horizontal loading bar with customizable width, thickness and animation speed.',
  subcategoryIds: ['progress'],

  html: LINEAR_LOADER_HTML,
  css: LINEAR_LOADER_CSS,
  previewComponent: LinearLoaderPreview,

  previewMinHeight: 180,

  previewColors: [
    { name: 'Progress Fill', hex: '#4F46E5' },
    { name: 'Track', hex: '#E0E7FF' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Progress Fill', hex: '#A5B4FC' },
      { name: 'Track', hex: '#312E81' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}