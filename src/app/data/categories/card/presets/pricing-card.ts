import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const PRICING_CARD_HTML = `
<article class="pricing-card">
  <span class="pricing-plan">Pro Plan</span>

  <div class="pricing-price">
    <strong>$19</strong>
    <span>/ month</span>
  </div>

  <p>Everything you need to grow your next project.</p>

  <ul class="pricing-features">
    <li>Unlimited projects</li>
    <li>Premium components</li>
    <li>Advanced customization</li>
    <li>Priority support</li>
  </ul>

  <button type="button" class="pricing-button">
    Get started
  </button>
</article>
`

export const PRICING_CARD_CSS = `
.pricing-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: #1e293b;
  color: #f8fafc;

  border: 1px solid #475569;
  border-radius: 12px;

  font-family: system-ui, sans-serif;
}

.pricing-plan {
  color: #a5b4fc;

  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.pricing-price {
  display: flex;
  align-items: baseline;
  gap: 6px;

  margin-top: 12px;
}

.pricing-price strong {
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -1.5px;
}

.pricing-price span {
  color: #94a3b8;
  font-size: 0.875rem;
}

.pricing-card p {
  margin: 12px 0 20px;

  color: #94a3b8;
  font-size: 0.875rem;
  line-height: 1.5;
}

.pricing-features {
  display: flex;
  flex-direction: column;
  gap: 12px;

  margin: 0 0 24px;
  padding: 20px 0 0;

  border-top: 1px solid #475569;

  list-style: none;
}

.pricing-features li {
  display: flex;
  align-items: center;
  gap: 10px;

  color: #e2e8f0;
  font-size: 0.875rem;
}

.pricing-features li::before {
  content: '';

  width: 6px;
  height: 11px;

  border-right: 2px solid #a5b4fc;
  border-bottom: 2px solid #a5b4fc;

  transform: rotate(45deg);
  flex-shrink: 0;
}

.pricing-button {
  width: 100%;
  padding: 12px 20px;

  background: #4f46e5;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  font-family: inherit;
  font-weight: 600;

  cursor: pointer;

  transition: background 150ms ease;
}

.pricing-button:hover {
  background: #4338ca;
}

.pricing-button:focus-visible {
  outline: 2px solid #a5b4fc;
  outline-offset: 3px;
}
`

@Component({
  selector: 'app-pricing-card-preview',
  template: PRICING_CARD_HTML,
  styles: [
    PRICING_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class PricingCardPreview {}

export const PRICING_CARD_PRESET: ComponentPreset = {
  id: 'pricing-card',
  name: 'Pricing Card',
  description: 'A modern pricing card with subscription details and features.',
  subcategoryIds: ['content'],

  html: PRICING_CARD_HTML,
  css: PRICING_CARD_CSS,
  previewComponent: PricingCardPreview,

  previewMinHeight: 460,
  defaultPreviewEnvironmentId: 'dark',

  previewColors: [
    { name: 'Background', hex: '#1E293B' },
    { name: 'Text', hex: '#F8FAFC' },
    { name: 'Muted Text', hex: '#94A3B8' },
    { name: 'Border', hex: '#475569' },
    { name: 'Accent', hex: '#A5B4FC' },
    { name: 'Button', hex: '#4F46E5' }
  ]
}