import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const TYPOGRAPHY_HERO_ARROW = `
<svg
  width="28"
  height="28"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M5 19 19 5M7 5h12v12" />
</svg>
`

const TYPOGRAPHY_HERO_CONTENT = `
<section class="typography-hero">
  <div class="typography-hero-eyebrow">
    <span>Independent design studio</span>
    <span>Est. 2026</span>
  </div>

  <div class="typography-hero-main">
    <h1 class="typography-hero-title">
      <span>Make it.</span>

      <span class="typography-hero-outline">
        Make it
      </span>

      <span>Matter.</span>
    </h1>

    <a
      class="typography-hero-arrow"
      href="/work"
      aria-label="Explore our work"
    >
      ${TYPOGRAPHY_HERO_ARROW}
    </a>
  </div>

  <div class="typography-hero-footer">
    <p>
      Design with purpose. Create with impact.
    </p>

    <a class="typography-hero-link" href="/work">
      Explore our work

      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 19 19 5M7 5h12v12" />
      </svg>
    </a>
  </div>
</section>
`

export const TYPOGRAPHY_HERO_HTML = `
<div class="typography-hero-container">
  ${TYPOGRAPHY_HERO_CONTENT}
</div>
`

export const TYPOGRAPHY_HERO_CSS = `
.typography-hero-container {
  width: 100%;

  container-name: typography-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.typography-hero {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: clamp(24px, 4cqi, 48px);

  width: 100%;
  padding: clamp(28px, 6cqi, 80px);

  background: #ffffff;
  color: #18181b;
}

.typography-hero-eyebrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;

  color: #71717a;

  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 1.5px;

  text-transform: uppercase;
}

.typography-hero-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.typography-hero-title {
  display: flex;
  flex-direction: column;

  min-width: 0;
  margin: 0;

  color: #18181b;

  font-size: clamp(2.5rem, 12cqi, 10rem);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.065em;

  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.typography-hero-title span {
  display: block;
}

/* Outlined typography */

@supports (-webkit-text-stroke: 1px #18181b) {
  .typography-hero-outline {
    color: transparent;

    -webkit-text-stroke: clamp(1px, 0.15cqi, 2px) #18181b;
  }
}

/* Circular CTA */

.typography-hero-arrow {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: clamp(48px, 10cqi, 100px);
  aspect-ratio: 1;

  background: #18181b;
  color: #ffffff;

  border-radius: 50%;

  text-decoration: none;

  transition:
    background 180ms ease,
    transform 180ms ease;
}

.typography-hero-arrow svg {
  width: 40%;
  height: 40%;

  transition: transform 180ms ease;
}

.typography-hero-arrow:hover {
  background: #4f46e5;

  transform: rotate(-8deg);
}

.typography-hero-arrow:hover svg {
  transform: translate(2px, -2px);
}

/* Footer */

.typography-hero-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;

  padding-top: 20px;

  border-top: 1px solid #18181b;
}

.typography-hero-footer p {
  margin: 0;

  color: #52525b;

  font-size: 0.875rem;
  line-height: 1.6;
}

.typography-hero-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: #18181b;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition: color 150ms ease;
}

.typography-hero-link:hover {
  color: #4f46e5;
}

.typography-hero a:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

/* Responsive layout */

@container typography-hero (max-width: 560px) {
  .typography-hero {
    padding: 28px 20px;
  }

  .typography-hero-main {
    gap: 16px;
  }

  .typography-hero-title {
    font-size: clamp(2.25rem, 11cqi, 4rem);
  }

  .typography-hero-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}

@container typography-hero (max-width: 360px) {
  .typography-hero-main {
    flex-direction: column;
    align-items: flex-start;
  }

  .typography-hero-arrow {
    align-self: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typography-hero a,
  .typography-hero-arrow svg {
    transition: none;
  }

  .typography-hero-arrow:hover,
  .typography-hero-arrow:hover svg {
    transform: none;
  }
}

@media (forced-colors: active) {
  .typography-hero-outline {
    color: CanvasText;
    -webkit-text-stroke: 0;
  }

  .typography-hero-arrow {
    border: 1px solid ButtonText;
  }
}
`

const TYPOGRAPHY_HERO_PREVIEW_HTML = `
<div
  class="typography-hero-container"
  (click)="$event.preventDefault()"
>
  ${TYPOGRAPHY_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-typography-hero-preview',
  standalone: true,
  template: TYPOGRAPHY_HERO_PREVIEW_HTML,
  styles: [
    TYPOGRAPHY_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class TypographyHeroPreview {}

export const TYPOGRAPHY_HERO_PRESET: ComponentPreset = {
  id: 'typography-hero',
  name: 'Typography Hero',
  description: 'A bold editorial hero section featuring oversized typography, outlined text and a circular call to action.',
  subcategoryIds: ['essential', 'styled'],

  html: TYPOGRAPHY_HERO_HTML,
  css: TYPOGRAPHY_HERO_CSS,
  previewComponent: TypographyHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 460,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Typography & CTA', hex: '#18181B' },
    { name: 'Eyebrow', hex: '#71717A' },
    { name: 'Description', hex: '#52525B' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}