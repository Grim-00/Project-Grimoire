import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const PRODUCT_CARD_HTML = `
<article class="product-card">
  <div class="product-image">
    <svg
      width="140"
      height="120"
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 48V37a28 28 0 0 1 56 0v11"
        stroke="#27272a"
        stroke-width="7"
        stroke-linecap="round"
      />
      <rect x="15" y="39" width="19" height="32" rx="8" fill="#18181b"/>
      <rect x="66" y="39" width="19" height="32" rx="8" fill="#18181b"/>
      <rect x="29" y="42" width="6" height="26" rx="3" fill="#52525b"/>
      <rect x="65" y="42" width="6" height="26" rx="3" fill="#52525b"/>
    </svg>
  </div>

  <div class="product-content">
    <span class="product-category">Audio</span>

    <h3>Studio Headphones</h3>

    <p>Immersive sound. Designed for everyday listening.</p>

    <div class="product-footer">
      <strong class="product-price">€129.00</strong>

      <button
        type="button"
        class="product-button"
        aria-label="Add Studio Headphones to cart"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h8.6
            a2 2 0 0 0 2-1.6L23 6H6"/>
        </svg>
      </button>
    </div>
  </div>
</article>
`

export const PRODUCT_CARD_CSS = `
.product-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 300px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  overflow: hidden;

  font-family: system-ui, sans-serif;
}

.product-image {
  display: grid;
  place-items: center;

  aspect-ratio: 16 / 10;

  background: #e4e4e7;
}

.product-image svg {
  max-width: 100%;
}

.product-image img {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;
}

.product-content {
  padding: 20px;
}

.product-category {
  color: #71717a;

  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.product-card h3 {
  margin: 6px 0 8px;

  font-size: 1.125rem;
  font-weight: 600;
}

.product-card p {
  margin: 0 20px 20px 0;

  color: #71717a;
  font-size: 0.875rem;
  line-height: 1.5;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
}

.product-button {
  display: grid;
  place-items: center;

  width: 40px;
  height: 40px;
  padding: 0;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 8px;

  cursor: pointer;
}

.product-button:hover {
  background: #3f3f46;
}

.product-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

@Component({
  selector: 'app-product-card-preview',
  template: PRODUCT_CARD_HTML,
  styles: [
    PRODUCT_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class ProductCardPreview {}

export const PRODUCT_CARD_PRESET: ComponentPreset = {
  id: 'product-card',
  name: 'Product Card',
  description: 'An e-commerce card with product image, price and purchase action.',
  subcategoryIds: ['content'],

  html: PRODUCT_CARD_HTML,
  css: PRODUCT_CARD_CSS,
  previewComponent: ProductCardPreview,

  previewMinHeight: 470,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Image Background', hex: '#E4E4E7' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' }
  ]
}