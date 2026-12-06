import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const ELEVATED_CARD_HTML = `
<article class="elevated-card">
  <div class="elevated-card-icon">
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
      <path d="m13 2-9 12h7l-1 8 10-12h-7Z" />
    </svg>
  </div>

  <h3>Take it further</h3>

  <p>
    Give important content more visual depth and prominence.
  </p>
</article>
`

export const ELEVATED_CARD_CSS = `
.elevated-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 290px;
  padding: 20px;

  background: #ffffff;
  color: #18181b;

  border-radius: 12px;

  box-shadow:
    0 4px 8px rgba(0, 0, 0, 0.04),
    0 12px 24px rgba(0, 0, 0, 0.07);

  font-family: system-ui, sans-serif;
}

.elevated-card-icon {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  background: #e0e7ff;
  color: #4f46e5;

  border-radius: 8px;
}

.elevated-card h3 {
  margin: 12px 0 6px;

  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
}

.elevated-card p {
  margin: 0;

  color: #71717a;
  font-size: 0.875rem;
  line-height: 1.5;
}
`

@Component({
  selector: 'app-elevated-card-preview',
  template: ELEVATED_CARD_HTML,
  styles: [
    ELEVATED_CARD_CSS,
    ':host { display: block; width: min(100%, 290px); }'
  ],
})
export class ElevatedCardPreview {}

export const ELEVATED_CARD_PRESET: ComponentPreset = {
  id: 'elevated-card',
  name: 'Elevated Card',
  description: 'A clean card with soft layered shadows and visual depth.',
  subcategoryIds: ['essential'],

  html: ELEVATED_CARD_HTML,
  css: ELEVATED_CARD_CSS,
  previewComponent: ElevatedCardPreview,

  previewMinHeight: 300,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Icon Background', hex: '#E0E7FF' }
  ]
}