import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const SELECTABLE_CARD_HTML = `
<label class="selectable-card">
  <input
    type="checkbox"
    class="selectable-card-input"
    name="standard-delivery"
    value="standard"
  />

  <span class="selectable-card-surface">
    <span class="selectable-card-header">
      <span class="selectable-card-icon">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="M3 8v8l9 5 9-5V8" />
          <path d="M12 13v8" />
          <path d="m7.5 5.5 9 5" />
        </svg>
      </span>

      <span class="selectable-card-indicator" aria-hidden="true">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
    </span>

    <strong class="selectable-card-title">
      Standard delivery
    </strong>

    <span class="selectable-card-description">
      Delivered within 3–5 business days.
    </span>

    <strong class="selectable-card-price">
      Free
    </strong>
  </span>
</label>
`

export const SELECTABLE_CARD_CSS = `
.selectable-card {
  position: relative;

  display: block;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;

  cursor: pointer;
}

.selectable-card-input {
  position: absolute;

  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;

  overflow: hidden;
  clip-path: inset(50%);

  border: 0;
  white-space: nowrap;
}

.selectable-card-surface {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;

  width: 100%;
  padding: 22px;

  background: #ffffff;
  color: #18181b;

  border: 2px solid #e4e4e7;
  border-radius: 12px;

  transition:
    background 200ms ease,
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.selectable-card:hover .selectable-card-surface {
  border-color: #a5b4fc;
}

.selectable-card-input:checked + .selectable-card-surface {
  background: #eef2ff;

  border-color: #6366f1;

  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.08);
}

.selectable-card-input:focus-visible + .selectable-card-surface {
  outline: 2px solid #4f46e5;
  outline-offset: 4px;
}

.selectable-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  margin-bottom: 18px;
}

.selectable-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #f4f4f5;
  color: #71717a;

  border-radius: 10px;

  transition:
    background 200ms ease,
    color 200ms ease;
}

.selectable-card-input:checked
  + .selectable-card-surface
  .selectable-card-icon {
  background: #e0e7ff;
  color: #4f46e5;
}

.selectable-card-indicator {
  display: grid;
  place-items: center;

  box-sizing: border-box;

  width: 22px;
  height: 22px;

  background: #ffffff;
  color: #ffffff;

  border: 1px solid #a1a1aa;
  border-radius: 5px;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.selectable-card-indicator svg {
  opacity: 0;

  transform: scale(0.6);

  transition:
    opacity 150ms ease,
    transform 150ms ease;
}

.selectable-card-input:checked
  + .selectable-card-surface
  .selectable-card-indicator {
  background: #4f46e5;
  border-color: #4f46e5;
}

.selectable-card-input:checked
  + .selectable-card-surface
  .selectable-card-indicator svg {
  opacity: 1;

  transform: scale(1);
}

.selectable-card-title {
  margin-bottom: 6px;

  font-size: 1.125rem;
  font-weight: 600;
}

.selectable-card-description {
  color: #71717a;

  font-size: 0.875rem;
  line-height: 1.5;
}

.selectable-card-price {
  margin-top: 18px;

  color: #4f46e5;

  font-size: 0.875rem;
  font-weight: 700;
}

.selectable-card-input:disabled + .selectable-card-surface {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .selectable-card-surface,
  .selectable-card-icon,
  .selectable-card-indicator,
  .selectable-card-indicator svg {
    transition: none;
  }
}
`

@Component({
  selector: 'app-selectable-card-preview',
  standalone: true,
  template: SELECTABLE_CARD_HTML,
  styles: [
    SELECTABLE_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class SelectableCardPreview {}

export const SELECTABLE_CARD_PRESET: ComponentPreset = {
  id: 'selectable-card',
  name: 'Selectable Card',
  description: 'An interactive selection card built around a native checkbox.',
  subcategoryIds: ['functional'],

  html: SELECTABLE_CARD_HTML,
  css: SELECTABLE_CARD_CSS,
  previewComponent: SelectableCardPreview,

  previewMinHeight: 340,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Selected Background', hex: '#EEF2FF' },
    { name: 'Selected Border', hex: '#6366F1' },
    { name: 'Accent', hex: '#4F46E5' }
  ]
}