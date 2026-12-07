import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const CHARACTER_COUNTER_INPUT_HTML = `
<div class="counter-field">
  <label class="counter-field-label">
    <span>Display name</span>

    <input
      type="text"
      class="counter-input"
      name="display-name"
      placeholder="Enter display name"
      maxlength="30"
      autocomplete="off"
    />
  </label>

  <div class="counter-info">
    <span class="counter-hint">
      Maximum 30 characters
    </span>

    <span class="counter-value">0 / 30</span>
  </div>
</div>
`

export const CHARACTER_COUNTER_INPUT_CSS = `
.counter-field {
  display: flex;
  flex-direction: column;
  gap: 7px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.counter-field-label {
  display: flex;
  flex-direction: column;
  gap: 8px;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.counter-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.counter-input::placeholder {
  color: #71717a;
}

.counter-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.counter-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.counter-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;

  color: #71717a;
  font-size: 0.75rem;
}

.counter-value {
  margin-left: auto;

  font-weight: 500;
  font-variant-numeric: tabular-nums;

  transition: color 150ms ease;
}

.counter-value.near-limit {
  color: #b45309;
}

.counter-value.at-limit {
  color: #dc2626;
}

.counter-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .counter-input,
  .counter-value {
    transition: none;
  }
}
`

export const CHARACTER_COUNTER_INPUT_JS = `
document.querySelectorAll('.counter-field').forEach(field => {
  const input = field.querySelector('.counter-input');
  const counter = field.querySelector('.counter-value');

  if (!input || !counter) return;

  function updateCounter() {
    const length = input.value.length;
    const maxLength = input.maxLength;

    counter.textContent = length + ' / ' + maxLength;

    counter.classList.toggle(
      'near-limit',
      length >= maxLength * 0.8 && length < maxLength
    );

    counter.classList.toggle(
      'at-limit',
      length >= maxLength
    );
  }

  input.addEventListener('input', updateCounter);

  updateCounter();
});
`

const CHARACTER_COUNTER_INPUT_PREVIEW_HTML = `
<div class="counter-field">
  <label class="counter-field-label">
    <span>Display name</span>

    <input
      #field
      type="text"
      class="counter-input"
      name="display-name"
      placeholder="Enter display name"
      [maxLength]="maxLength"
      autocomplete="off"
      (input)="length.set(field.value.length)"
    />
  </label>

  <div class="counter-info">
    <span class="counter-hint">
      Maximum {{ maxLength }} characters
    </span>

    <span
      class="counter-value"
      [class.near-limit]="nearLimit()"
      [class.at-limit]="atLimit()"
    >
      {{ length() }} / {{ maxLength }}
    </span>
  </div>
</div>
`

const CHARACTER_COUNTER_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .counter-field-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .counter-info {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .counter-value.near-limit {
    color: #fbbf24;
}

:host-context([data-preview-environment="dark"])
  .counter-value.at-limit {
    color: #f87171;
}
`

@Component({
  selector: 'app-character-counter-input-preview',
  standalone: true,
  template: CHARACTER_COUNTER_INPUT_PREVIEW_HTML,
  styles: [
    CHARACTER_COUNTER_INPUT_CSS,
    CHARACTER_COUNTER_INPUT_PREVIEW_CSS
  ],
})
export class CharacterCounterInputPreview {
  protected readonly maxLength = 30
  protected readonly length = signal(0)

  protected nearLimit(): boolean {
    return this.length() >= this.maxLength * 0.8
      && this.length() < this.maxLength
  }

  protected atLimit(): boolean {
    return this.length() >= this.maxLength
  }
}

export const CHARACTER_COUNTER_INPUT_PRESET: ComponentPreset = {
  id: 'character-counter-input',
  name: 'Character Counter Input',
  description: 'A text field with a live character counter and limit indicators.',
  subcategoryIds: ['functional', 'validation'],

  html: CHARACTER_COUNTER_INPUT_HTML,
  css: CHARACTER_COUNTER_INPUT_CSS,
  javascript: CHARACTER_COUNTER_INPUT_JS,
  previewComponent: CharacterCounterInputPreview,

  previewMinHeight: 240,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Focus', hex: '#4F46E5' },
    { name: 'Near Limit', hex: '#B45309' },
    { name: 'At Limit', hex: '#DC2626' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Placeholder', hex: '#71717A' },
      { name: 'Muted Text', hex: '#A1A1AA' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Focus', hex: '#4F46E5' },
      { name: 'Near Limit', hex: '#FBBF24' },
      { name: 'At Limit', hex: '#F87171' }
    ]
  }
}