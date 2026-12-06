import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const HOVER_LIFT_CARD_HTML = `
<article class="hover-lift-card">
  <div class="hover-lift-card-icon">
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
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  </div>

  <h3>Rise above.</h3>

  <p>
    Give your content more depth with
    a subtle and responsive interaction.
  </p>

  <button type="button" class="hover-lift-card-button">
    Learn more
    <span aria-hidden="true">→</span>
  </button>
</article>
`

export const HOVER_LIFT_CARD_CSS = `
.hover-lift-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);

  font-family: system-ui, sans-serif;

  transition:
    transform 250ms ease,
    box-shadow 250ms ease,
    border-color 250ms ease;
}

.hover-lift-card:hover,
.hover-lift-card:focus-within {
  transform: translateY(-8px);

  border-color: #c7d2fe;

  box-shadow:
    0 8px 16px rgba(0, 0, 0, 0.06),
    0 20px 32px rgba(0, 0, 0, 0.12);
}

.hover-lift-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #e0e7ff;
  color: #4f46e5;

  border-radius: 10px;
}

.hover-lift-card h3 {
  margin: 18px 0 8px;

  font-size: 1.25rem;
  font-weight: 600;
}

.hover-lift-card p {
  margin: 0 0 22px;

  color: #71717a;
  font-size: 0.875rem;
  line-height: 1.6;
}

.hover-lift-card-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 0;

  background: transparent;
  color: #4f46e5;

  border: none;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  cursor: pointer;
}

.hover-lift-card-button span {
  transition: transform 200ms ease;
}

.hover-lift-card-button:hover span {
  transform: translateX(4px);
}

.hover-lift-card-button:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .hover-lift-card,
  .hover-lift-card-button span {
    transition: none;
  }

  .hover-lift-card:hover,
  .hover-lift-card:focus-within,
  .hover-lift-card-button:hover span {
    transform: none;
  }
}
`

@Component({
  selector: 'app-hover-lift-card-preview',
  template: HOVER_LIFT_CARD_HTML,
  styles: [
    HOVER_LIFT_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class HoverLiftCardPreview {}

export const HOVER_LIFT_CARD_PRESET: ComponentPreset = {
  id: 'hover-lift-card',
  name: 'Hover Lift Card',
  description: 'A responsive card with elevation and dynamic shadows on hover.',
  subcategoryIds: ['animated'],

  html: HOVER_LIFT_CARD_HTML,
  css: HOVER_LIFT_CARD_CSS,
  previewComponent: HoverLiftCardPreview,

  previewMinHeight: 370,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Accent Background', hex: '#E0E7FF' }
  ]
}