import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { SAND_ENVIRONMENT } from '../../../preview-environemnts'

const PRODUCT_HERO_ILLUSTRATION = `
<svg
  class="product-hero-image"
  viewBox="0 0 420 440"
  xmlns="http://www.w3.org/2000/svg"
  role="img"
  aria-label="Illustration of black over-ear wireless headphones"
>
  <!-- Decorative background -->
  <circle cx="210" cy="215" r="180" fill="#e7dfd1" />

  <circle
    cx="210" cy="215" r="165"
    fill="none"
    stroke="#d6cdc0"
    stroke-dasharray="4 8"
  />

  <ellipse
    cx="210" cy="393"
    rx="128" ry="18"
    fill="#292524"
    opacity="0.1"
  />

  <!-- Headband -->
  <path
    d="M92 264V180
      a118 118 0 0 1 236 0
      v84"
    fill="none"
    stroke="#292524"
    stroke-width="34"
    stroke-linecap="round"
  />

  <path
    d="M99 181
      a111 111 0 0 1 222 0"
    fill="none"
    stroke="#78716c"
    stroke-width="5"
    stroke-linecap="round"
  />

  <path
    d="M115 153
      a99 99 0 0 1 190 0"
    fill="none"
    stroke="#57534e"
    stroke-width="14"
    stroke-linecap="round"
  />

  <!-- Hinges -->
  <rect x="75" y="218" width="35" height="52" rx="8" fill="#57534e" />
  <rect x="310" y="218" width="35" height="52" rx="8" fill="#57534e" />

  <!-- Left earcup -->
  <rect
    x="48" y="224"
    width="94" height="156"
    rx="42"
    fill="#292524"
  />

  <rect
    x="83" y="233"
    width="64" height="138"
    rx="28"
    fill="#57534e"
  />

  <rect
    x="119" y="245"
    width="28" height="114"
    rx="14"
    fill="#44403c"
  />

  <!-- Right earcup -->
  <rect
    x="278" y="224"
    width="94" height="156"
    rx="42"
    fill="#292524"
  />

  <rect
    x="273" y="233"
    width="64" height="138"
    rx="28"
    fill="#57534e"
  />

  <rect
    x="273" y="245"
    width="28" height="114"
    rx="14"
    fill="#44403c"
  />

  <!-- Details -->
  <path
    d="M66 265v55M354 265v55"
    stroke="#a8a29e"
    stroke-width="4"
    stroke-linecap="round"
  />

  <rect x="341" y="343" width="12" height="4" rx="2" fill="#78716c" />
  <circle cx="339" cy="357" r="3" fill="#a3e635" />
</svg>
`

const PRODUCT_HERO_CHECK = `
<svg
  width="16" height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="m5 12 4 4L19 6" />
</svg>
`

const PRODUCT_HERO_CONTENT = `
<section class="product-hero">
  <div class="product-hero-content">
    <span class="product-hero-eyebrow">
      Designed for every day
    </span>

    <h1 class="product-hero-title">
      Sound, perfected.
    </h1>

    <p class="product-hero-description">
      Experience every detail with immersive wireless audio.
      Premium sound, exceptional comfort and a design
      that fits your lifestyle.
    </p>

    <ul class="product-hero-features">
      <li>
        ${PRODUCT_HERO_CHECK}
        Active noise cancellation
      </li>

      <li>
        ${PRODUCT_HERO_CHECK}
        Up to 40 hours of battery life
      </li>

      <li>
        ${PRODUCT_HERO_CHECK}
        Lightweight, premium design
      </li>
    </ul>

    <div class="product-hero-purchase">
      <span class="product-hero-price">$129.00</span>

      <a class="product-hero-cta" href="/product">
        Shop now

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
    </div>
  </div>

  <div class="product-hero-visual">
    ${PRODUCT_HERO_ILLUSTRATION}

    <span class="product-hero-visual-caption">
      Studio One — Wireless
    </span>
  </div>
</section>
`

export const PRODUCT_HERO_HTML = `
<div class="product-hero-container">
  ${PRODUCT_HERO_CONTENT}
</div>
`

export const PRODUCT_HERO_CSS = `
.product-hero-container {
  width: 100%;

  container-name: product-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.product-hero {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(24px, 5cqi, 72px);

  width: 100%;
  min-height: 420px;
  padding: clamp(28px, 6cqi, 80px);

  background: #f5f0e6;
  color: #292524;
}

.product-hero-content {
  display: flex;
  flex-direction: column;
  gap: 20px;

  min-width: 0;
}

.product-hero-eyebrow {
  color: #57534e;

  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 2px;

  text-transform: uppercase;
}

.product-hero-title {
  margin: 0;

  font-size: clamp(2.25rem, 6cqi, 5rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.055em;

  overflow-wrap: anywhere;
}

.product-hero-description {
  max-width: 460px;
  margin: 0;

  color: #57534e;

  font-size: clamp(0.875rem, 1.8cqi, 1.125rem);
  line-height: 1.7;
}

/* Product features */

.product-hero-features {
  display: flex;
  flex-direction: column;
  gap: 10px;

  margin: 0;
  padding: 0;

  list-style: none;
}

.product-hero-features li {
  display: flex;
  align-items: center;
  gap: 10px;

  color: #44403c;

  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.5;
}

.product-hero-features svg {
  flex-shrink: 0;
  color: #57534e;
}

/* Purchase section */

.product-hero-purchase {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px 24px;

  margin-top: 12px;
}

.product-hero-price {
  font-size: clamp(1.5rem, 3cqi, 2rem);
  font-weight: 750;

  white-space: nowrap;
}

.product-hero-cta {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 13px 22px;

  background: #292524;
  color: #ffffff;

  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition: background 180ms ease;
}

.product-hero-cta:hover {
  background: #44403c;
}

.product-hero-cta svg {
  flex-shrink: 0;

  transition: transform 180ms ease;
}

.product-hero-cta:hover svg {
  transform: translateX(4px);
}

.product-hero-cta:focus-visible {
  outline: 2px solid #57534e;
  outline-offset: 4px;
}

/* Product illustration */

.product-hero-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  min-width: 0;
}

.product-hero-image {
  display: block;

  width: 100%;
  max-width: 460px;
  height: auto;

  transition: transform 350ms ease;
}

.product-hero-visual:hover .product-hero-image {
  transform: translateY(-8px);
}

.product-hero-visual-caption {
  color: #57534e;

  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 1.5px;

  text-align: center;
  text-transform: uppercase;
}

/* Responsive layout */

@container product-hero (max-width: 640px) {
  .product-hero {
    grid-template-columns: minmax(0, 1fr);

    gap: 36px;
    padding: 36px 24px;
  }

  .product-hero-content {
    align-items: center;

    text-align: center;
  }

  .product-hero-features {
    align-items: flex-start;
    text-align: left;
  }

  .product-hero-purchase {
    justify-content: center;
  }

  .product-hero-image {
    max-width: 320px;
  }
}

@container product-hero (max-width: 360px) {
  .product-hero {
    padding: 28px 16px;
  }

  .product-hero-purchase {
    flex-direction: column;
    width: 100%;
  }

  .product-hero-cta {
    width: 100%;
    max-width: 260px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .product-hero-image,
  .product-hero-cta,
  .product-hero-cta svg {
    transition: none;
  }

  .product-hero-visual:hover .product-hero-image,
  .product-hero-cta:hover svg {
    transform: none;
  }
}
`

const PRODUCT_HERO_PREVIEW_HTML = `
<div
  class="product-hero-container"
  (click)="$event.preventDefault()"
>
  ${PRODUCT_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-product-hero-preview',
  standalone: true,
  template: PRODUCT_HERO_PREVIEW_HTML,
  styles: [
    PRODUCT_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class ProductHeroPreview {}

export const PRODUCT_HERO_PRESET: ComponentPreset = {
  id: 'product-hero',
  name: 'Product Hero',
  description: 'An elegant product showcase with a large illustration, key features, pricing and a purchase link.',
  subcategoryIds: ['showcase'],

  html: PRODUCT_HERO_HTML,
  css: PRODUCT_HERO_CSS,
  previewComponent: ProductHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 480,

  previewEnvironments: [
    SAND_ENVIRONMENT
  ],

  defaultPreviewEnvironmentId: SAND_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#F5F0E6' },
    { name: 'Title & CTA', hex: '#292524' },
    { name: 'Description', hex: '#57534E' },
    { name: 'Features & CTA Hover', hex: '#44403C' },
    { name: 'CTA Text', hex: '#FFFFFF' },
    { name: 'Visual Background', hex: '#E7DFD1' },
    { name: 'Decorative Border', hex: '#D6CDC0' },
    { name: 'Product Details', hex: '#78716C' },
    { name: 'Product Highlights', hex: '#A8A29E' },
    { name: 'Product Indicator', hex: '#A3E635' }
  ]
}