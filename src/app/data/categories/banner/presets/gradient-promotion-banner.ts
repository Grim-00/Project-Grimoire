import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const GRADIENT_PROMOTION_BANNER_CONTENT = `
<section class="promotion-banner">
  <span class="promotion-banner-icon">
    <svg
      width="28" height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M5 12v9h14v-9M12 8v13" />
      <path d="M12 8H8a3 3 0 1 1 3-3l1 3Z" />
      <path d="M12 8h4a3 3 0 1 0-3-3l-1 3Z" />
    </svg>
  </span>

  <div class="promotion-banner-content">
    <span class="promotion-banner-eyebrow">
      Exclusive offer
    </span>

    <h2 class="promotion-banner-title">
      Get 30% off Premium.
    </h2>

    <p class="promotion-banner-description">
      Unlock all features for less.
      Upgrade your experience today.
    </p>
  </div>

  <a class="promotion-banner-cta" href="/pricing">
    Claim offer

    <svg
      width="18" height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </a>
</section>
`

export const GRADIENT_PROMOTION_BANNER_HTML = `
<div class="promotion-banner-container">
  ${GRADIENT_PROMOTION_BANNER_CONTENT}
</div>
`

export const GRADIENT_PROMOTION_BANNER_CSS = `
.promotion-banner-container {
  width: 100%;

  container-name: promotion-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.promotion-banner {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;

  width: 100%;
  padding: clamp(20px, 4cqi, 36px);

  background: linear-gradient(
    110deg,
    #4f46e5,
    #be185d
  );

  color: #ffffff;

  border-radius: 10px;
}

/* Decorative background */

.promotion-banner::before,
.promotion-banner::after {
  content: '';

  position: absolute;
  z-index: -1;

  aspect-ratio: 1;

  background: rgba(255, 255, 255, 0.08);

  border-radius: 50%;

  pointer-events: none;
}

.promotion-banner::before {
  top: -160px;
  right: -60px;

  width: 300px;
}

.promotion-banner::after {
  bottom: -180px;
  left: 10%;

  width: 260px;
}

/* Icon */

.promotion-banner-icon {
  display: grid;
  place-items: center;

  width: 56px;
  height: 56px;

  background: rgba(255, 255, 255, 0.15);

  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 12px;
}

/* Content */

.promotion-banner-content {
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
}

.promotion-banner-eyebrow {
  color: #fce7f3;

  font-size: 0.6875rem;
  font-weight: 650;
  letter-spacing: 1.5px;

  text-transform: uppercase;
}

.promotion-banner-title {
  margin: 0;

  font-size: clamp(1.25rem, 3cqi, 2rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.035em;

  overflow-wrap: anywhere;
}

.promotion-banner-description {
  margin: 0;

  color: #ffffff;

  font-size: 0.8125rem;
  line-height: 1.6;
}

/* Call to action */

.promotion-banner-cta {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 12px 18px;

  background: #ffffff;
  color: #4338ca;

  border-radius: 7px;

  font-size: 0.875rem;
  font-weight: 650;

  text-decoration: none;
  white-space: nowrap;

  transition:
    background 150ms ease,
    box-shadow 150ms ease;
}

.promotion-banner-cta:hover {
  background: #e0e7ff;

  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.promotion-banner-cta svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.promotion-banner-cta:hover svg {
  transform: translateX(3px);
}

.promotion-banner-cta:active {
  background: #c7d2fe;
}

.promotion-banner-cta:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

/* Responsive layout */

@container promotion-banner (max-width: 600px) {
  .promotion-banner {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;

    gap: 16px;
    padding: 20px;
  }

  .promotion-banner-cta {
    grid-column: 2;
    justify-self: start;
  }

  .promotion-banner-icon {
    width: 44px;
    height: 44px;
  }
}

@container promotion-banner (max-width: 360px) {
  .promotion-banner {
    gap: 12px;
    padding: 16px;
  }

  .promotion-banner-cta {
    grid-column: 1 / -1;

    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .promotion-banner-cta,
  .promotion-banner-cta svg {
    transition: none;
  }

  .promotion-banner-cta:hover svg {
    transform: none;
  }
}
`

const GRADIENT_PROMOTION_BANNER_PREVIEW_HTML = `
<div
  class="promotion-banner-container"
  (click)="$event.preventDefault()"
>
  ${GRADIENT_PROMOTION_BANNER_CONTENT}
</div>
`

@Component({
  selector: 'app-gradient-promotion-banner-preview',
  standalone: true,
  template: GRADIENT_PROMOTION_BANNER_PREVIEW_HTML,
  styles: [
    GRADIENT_PROMOTION_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class GradientPromotionBannerPreview {}

export const GRADIENT_PROMOTION_BANNER_PRESET: ComponentPreset = {
  id: 'gradient-promotion-banner',
  name: 'Gradient Promotion Banner',
  description: 'A vibrant promotional banner with decorative shapes, a gift icon and a contrasting call to action.',
  subcategoryIds: ['promotional'],

  html: GRADIENT_PROMOTION_BANNER_HTML,
  css: GRADIENT_PROMOTION_BANNER_CSS,
  previewComponent: GradientPromotionBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 220,

  previewColors: [
    { name: 'Gradient Start', hex: '#4F46E5' },
    { name: 'Gradient End', hex: '#BE185D' },
    { name: 'Text & CTA Background', hex: '#FFFFFF' },
    { name: 'Eyebrow', hex: '#FCE7F3' },
    { name: 'CTA Text', hex: '#4338CA' },
    { name: 'CTA Hover', hex: '#E0E7FF' },
    { name: 'CTA Active', hex: '#C7D2FE' },
    { name: 'Icon Background', hex: '#FFFFFF26' },
    { name: 'Icon Border', hex: '#FFFFFF40' },
    { name: 'Decorations', hex: '#FFFFFF14' }
  ]
}