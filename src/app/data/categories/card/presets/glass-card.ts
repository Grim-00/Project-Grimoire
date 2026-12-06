import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { AURORA_ENVIRONMENT, SUNSET_ENVIRONMENT } from '../../../preview-environemnts'

export const GLASS_CARD_HTML = `
<article class="glass-card">
  <div class="glass-card-icon">
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" />
    </svg>
  </div>

  <h3>Beyond ordinary.</h3>

  <p>
    A different perspective on design.
    Discover beauty in simplicity.
  </p>

  <button type="button" class="glass-card-button">
    Explore more
  </button>
</article>
`

export const GLASS_CARD_CSS = `
.glass-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: rgba(23, 21, 45, 0.65);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 14px;

  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);

  font-family: system-ui, sans-serif;
}

.glass-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: rgba(255, 255, 255, 0.12);

  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
}

.glass-card h3 {
  margin: 18px 0 8px;

  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.5px;
}

.glass-card p {
  margin: 0 0 22px;

  color: #e2e8f0;
  font-size: 0.875rem;
  line-height: 1.6;
}

.glass-card-button {
  padding: 10px 18px;

  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 6px;

  font-family: inherit;
  font-weight: 500;

  cursor: pointer;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.glass-card-button:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.6);
}

.glass-card-button:active {
  background: rgba(255, 255, 255, 0.35);
}

.glass-card-button:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .glass-card-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-glass-card-preview',
  template: GLASS_CARD_HTML,
  styles: [
    GLASS_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class GlassCardPreview {}

export const GLASS_CARD_PRESET: ComponentPreset = {
  id: 'glass-card',
  name: 'Glass Card',
  description: 'A translucent glassmorphism card with background blur.',
  subcategoryIds: ['styled'],

  html: GLASS_CARD_HTML,
  css: GLASS_CARD_CSS,
  previewComponent: GlassCardPreview,

  previewMinHeight: 370,
  defaultPreviewEnvironmentId: 'aurora',

  previewEnvironments: [
    AURORA_ENVIRONMENT,
    SUNSET_ENVIRONMENT
  ],

  previewColors: [
    { name: 'Background', hex: '#17152DA6' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Muted Text', hex: '#E2E8F0' },
    { name: 'Border', hex: '#FFFFFF59' },
    { name: 'Surface', hex: '#FFFFFF1F' }
  ]
}