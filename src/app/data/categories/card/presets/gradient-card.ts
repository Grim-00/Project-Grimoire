import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const GRADIENT_CARD_HTML = `
<article class="gradient-card">
  <div class="gradient-card-content">
    <div class="gradient-card-icon">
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
        <path d="m13 2-9 12h7l-1 8 10-12h-7Z" />
      </svg>
    </div>

    <h3>Create more.</h3>

    <p>
      Bring your next idea to life with
      endless creative possibilities.
    </p>

    <button type="button" class="gradient-card-button">
      Get started
      <span aria-hidden="true">→</span>
    </button>
  </div>
</article>
`

export const GRADIENT_CARD_CSS = `
.gradient-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: linear-gradient(
    135deg,
    #4f46e5,
    #be185d
  );

  color: #ffffff;
  border-radius: 14px;

  font-family: system-ui, sans-serif;
}

.gradient-card::before,
.gradient-card::after {
  content: '';

  position: absolute;

  border: 20px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;

  pointer-events: none;

  z-index: -1;
}

.gradient-card::before {
  top: -90px;
  right: -80px;

  width: 180px;
  height: 180px;
}

.gradient-card::after {
  top: -125px;
  right: -115px;

  width: 250px;
  height: 250px;
}

.gradient-card-content {
  position: relative;
}

.gradient-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
}

.gradient-card h3 {
  margin: 18px 0 8px;

  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.gradient-card p {
  margin: 0 0 22px;

  color: #f5f3ff;
  font-size: 0.875rem;
  line-height: 1.6;
}

.gradient-card-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  padding: 10px 18px;

  background: #ffffff;
  color: #4f46e5;

  border: none;
  border-radius: 6px;

  font-family: inherit;
  font-weight: 600;

  cursor: pointer;

  transition: background 150ms ease;
}

.gradient-card-button span {
  transition: transform 150ms ease;
}

.gradient-card-button:hover {
  background: #eef2ff;
}

.gradient-card-button:hover span {
  transform: translateX(4px);
}

.gradient-card-button:active {
  background: #e0e7ff;
}

.gradient-card-button:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .gradient-card-button,
  .gradient-card-button span {
    transition: none;
  }

  .gradient-card-button:hover span {
    transform: none;
  }
}
`

@Component({
  selector: 'app-gradient-card-preview',
  template: GRADIENT_CARD_HTML,
  styles: [
    GRADIENT_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class GradientCardPreview {}

export const GRADIENT_CARD_PRESET: ComponentPreset = {
  id: 'gradient-card',
  name: 'Gradient Card',
  description: 'A vibrant gradient card with decorative geometric shapes.',
  subcategoryIds: ['styled'],

  html: GRADIENT_CARD_HTML,
  css: GRADIENT_CARD_CSS,
  previewComponent: GradientCardPreview,

  previewMinHeight: 370,

  previewColors: [
    { name: 'Gradient Start', hex: '#4F46E5' },
    { name: 'Gradient End', hex: '#BE185D' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Muted Text', hex: '#F5F3FF' },
    { name: 'Button Hover', hex: '#EEF2FF' }
  ]
}