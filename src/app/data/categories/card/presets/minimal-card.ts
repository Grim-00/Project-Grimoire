import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const MINIMAL_CARD_HTML = `
<article class="minimal-card">
  <div class="minimal-card-icon">
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2 10 5-10 5L2 7Z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </svg>
  </div>

  <h3>Everything you need</h3>

  <p>
    Build your next project with simple and reusable components.
  </p>
</article>
`

export const MINIMAL_CARD_CSS = `
.minimal-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 290px;
  padding: 20px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 10px;

  font-family: system-ui, sans-serif;
}

.minimal-card-icon {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  background: #f4f4f5;
  border-radius: 8px;
}

.minimal-card h3 {
  margin: 12px 0 6px;

  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
}

.minimal-card p {
  margin: 0;

  color: #71717a;
  font-size: 0.875rem;
  line-height: 1.5;
}
`

@Component({
  selector: 'app-minimal-card-preview',
  template: MINIMAL_CARD_HTML,
  styles: [
    MINIMAL_CARD_CSS,
    ':host { display: block; width: min(100%, 290px); }'
  ],
})
export class MinimalCardPreview {}

export const MINIMAL_CARD_PRESET: ComponentPreset = {
  id: 'minimal-card',
  name: 'Minimal Card',
  description: 'A clean and minimal container for informational content.',
  subcategoryIds: ['essential'],

  html: MINIMAL_CARD_HTML,
  css: MINIMAL_CARD_CSS,
  previewComponent: MinimalCardPreview,

  previewMinHeight: 300,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Icon Background', hex: '#F4F4F5' }
  ]
}