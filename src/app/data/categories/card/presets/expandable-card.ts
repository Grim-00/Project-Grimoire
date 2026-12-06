import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const EXPANDABLE_CARD_HTML = `
<details class="expandable-card">
  <summary class="expandable-card-header">
    <span class="expandable-card-icon">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m12 2 10 5-10 5L2 7Z" />
        <path d="m2 12 10 5 10-5" />
        <path d="m2 17 10 5 10-5" />
      </svg>
    </span>

    <span class="expandable-card-heading">
      <strong>Additional details</strong>
      <span>Discover more information.</span>
    </span>

    <svg
      class="expandable-card-chevron"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </summary>

  <div class="expandable-card-content">
    <p>
      Keep your interface organized by revealing additional
      information only when it is needed.
    </p>

    <ul>
      <li>Lightweight structure</li>
      <li>Native browser behavior</li>
      <li>No JavaScript required</li>
    </ul>
  </div>
</details>
`

export const EXPANDABLE_CARD_CSS = `
.expandable-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 320px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  font-family: system-ui, sans-serif;
}

.expandable-card-header {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 18px;

  border-radius: 11px;

  list-style: none;
  cursor: pointer;

  transition: background 150ms ease;
}

.expandable-card-header::-webkit-details-marker {
  display: none;
}

.expandable-card-header::marker {
  content: '';
}

.expandable-card-header:hover {
  background: #fafafa;
}

.expandable-card-header:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

.expandable-card-icon {
  display: grid;
  place-items: center;

  width: 40px;
  height: 40px;

  background: #eef2ff;
  color: #4f46e5;

  border-radius: 8px;

  flex-shrink: 0;
}

.expandable-card-heading {
  display: flex;
  flex-direction: column;
  gap: 4px;

  flex: 1;
  min-width: 0;
}

.expandable-card-heading strong {
  font-size: 0.875rem;
  font-weight: 600;
}

.expandable-card-heading span {
  color: #71717a;
  font-size: 0.75rem;
  line-height: 1.4;
}

.expandable-card-chevron {
  color: #71717a;

  flex-shrink: 0;

  transition: transform 200ms ease;
}

.expandable-card[open] .expandable-card-chevron {
  transform: rotate(180deg);
}

.expandable-card-content {
  margin: 0 18px;
  padding: 18px 0;

  color: #52525b;

  border-top: 1px solid #e4e4e7;

  font-size: 0.875rem;
  line-height: 1.6;
}

.expandable-card-content p {
  margin: 0 0 14px;
}

.expandable-card-content ul {
  display: flex;
  flex-direction: column;
  gap: 6px;

  margin: 0;
  padding-left: 18px;
}

.expandable-card-content li::marker {
  color: #4f46e5;
}

@media (prefers-reduced-motion: reduce) {
  .expandable-card-header,
  .expandable-card-chevron {
    transition: none;
  }
}
`

@Component({
  selector: 'app-expandable-card-preview',
  standalone: true,
  template: EXPANDABLE_CARD_HTML,
  styles: [
    EXPANDABLE_CARD_CSS,
    ':host { display: block; width: min(100%, 320px); }'
  ],
})
export class ExpandableCardPreview {}

export const EXPANDABLE_CARD_PRESET: ComponentPreset = {
  id: 'expandable-card',
  name: 'Expandable Card',
  description: 'A collapsible card with additional content and native HTML behavior.',
  subcategoryIds: ['functional'],

  html: EXPANDABLE_CARD_HTML,
  css: EXPANDABLE_CARD_CSS,
  previewComponent: ExpandableCardPreview,

  previewMinHeight: 400,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Icon Background', hex: '#EEF2FF' },
    { name: 'Accent', hex: '#4F46E5' }
  ]
}