import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const OUTLINE_CARD_HTML = `
<article class="outline-card">
  <div class="outline-card-icon">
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
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18" />
      <path d="M9 9v12" />
    </svg>
  </div>

  <h3>Made for simplicity</h3>

  <p>
    A lightweight container that blends into your interface.
  </p>
</article>
`

export const OUTLINE_CARD_CSS = `
.outline-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 290px;
  padding: 20px;

  background: transparent;
  color: #18181b;

  border: 1px solid #71717a;
  border-radius: 8px;

  font-family: system-ui, sans-serif;
}

.outline-card-icon {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  border: 1px solid #a1a1aa;
  border-radius: 8px;
}

.outline-card h3 {
  margin: 12px 0 6px;

  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
}

.outline-card p {
  margin: 0;

  color: #52525b;
  font-size: 0.875rem;
  line-height: 1.5;
}
`

const OUTLINE_CARD_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 290px);
}

:host-context([data-preview-environment="dark"]) .outline-card {
  color: #ffffff;
  border-color: #a1a1aa;
}

:host-context([data-preview-environment="dark"]) .outline-card p {
  color: #d4d4d8;
}

:host-context([data-preview-environment="dark"]) .outline-card-icon {
  border-color: #71717a;
}
`

@Component({
  selector: 'app-outline-card-preview',
  template: OUTLINE_CARD_HTML,
  styles: [
    OUTLINE_CARD_CSS,
    OUTLINE_CARD_PREVIEW_CSS
  ],
})
export class OutlineCardPreview {}

export const OUTLINE_CARD_PRESET: ComponentPreset = {
  id: 'outline-card',
  name: 'Outline Card',
  description: 'A transparent card with a lightweight outlined surface.',
  subcategoryIds: ['essential'],

  html: OUTLINE_CARD_HTML,
  css: OUTLINE_CARD_CSS,
  previewComponent: OutlineCardPreview,

  defaultPreviewEnvironmentId: 'light',

  previewMinHeight: 300,

  previewColors: [
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#52525B' },
    { name: 'Border', hex: '#71717A' },
    { name: 'Icon Border', hex: '#A1A1AA' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Muted Text', hex: '#D4D4D8' },
      { name: 'Border', hex: '#A1A1AA' },
      { name: 'Icon Border', hex: '#71717A' }
    ]
  }
}