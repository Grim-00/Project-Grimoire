import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const NUMBER_INPUT_HTML = `
<div class="number-field">
  <label class="number-field-label">
    <span>Quantity</span>

    <input
      type="number"
      class="number-input"
      name="quantity"
      min="0"
      max="99"
      step="1"
      value="1"
    />
  </label>

  <button
    type="button"
    class="number-button number-decrease"
    aria-label="Decrease quantity"
  >
    −
  </button>

  <button
    type="button"
    class="number-button number-increase"
    aria-label="Increase quantity"
  >
    +
  </button>
</div>
`

export const NUMBER_INPUT_CSS = `
.number-field {
  position: relative;

  width: 100%;
  max-width: 240px;

  font-family: system-ui, sans-serif;
}

.number-field-label {
  display: flex;
  flex-direction: column;
  gap: 8px;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.number-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  height: 44px;
  padding: 0 44px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  text-align: center;

  appearance: textfield;
  -moz-appearance: textfield;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.number-input::-webkit-inner-spin-button,
.number-input::-webkit-outer-spin-button {
  appearance: none;
  margin: 0;
}

.number-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.number-button {
  position: absolute;
  bottom: 4px;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  padding: 0;

  background: #f4f4f5;
  color: #52525b;

  border: none;
  border-radius: 4px;

  font-family: inherit;
  font-size: 1.25rem;
  line-height: 1;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.number-decrease {
  left: 4px;
}

.number-increase {
  right: 4px;
}

.number-button:hover {
  background: #e0e7ff;
  color: #4f46e5;
}

.number-button:active {
  background: #c7d2fe;
}

.number-button:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: -2px;
}

.number-button:disabled,
.number-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .number-input,
  .number-button {
    transition: none;
  }
}
`

export const NUMBER_INPUT_JS = `
document.querySelectorAll('.number-field').forEach(field => {
  const input = field.querySelector('.number-input');
  const decrease = field.querySelector('.number-decrease');
  const increase = field.querySelector('.number-increase');

  if (!input || !decrease || !increase) return;

  function changeValue(direction) {
    if (input.disabled || input.readOnly) return;

    const previousValue = input.value;

    if (direction === 1) {
      input.stepUp();
    } else {
      input.stepDown();
    }

    if (input.value !== previousValue) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  decrease.addEventListener('click', () => changeValue(-1));
  increase.addEventListener('click', () => changeValue(1));
});
`

const NUMBER_INPUT_PREVIEW_HTML = `
<div class="number-field">
  <label class="number-field-label">
    <span>Quantity</span>

    <input
      #field
      type="number"
      class="number-input"
      name="quantity"
      min="0"
      max="99"
      step="1"
      value="1"
    />
  </label>

  <button
    type="button"
    class="number-button number-decrease"
    aria-label="Decrease quantity"
    (click)="changeValue(field, -1)"
  >
    −
  </button>

  <button
    type="button"
    class="number-button number-increase"
    aria-label="Increase quantity"
    (click)="changeValue(field, 1)"
  >
    +
  </button>
</div>
`

const NUMBER_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 240px);
}

:host-context([data-preview-environment="dark"])
  .number-field-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-number-input-preview',
  standalone: true,
  template: NUMBER_INPUT_PREVIEW_HTML,
  styles: [
    NUMBER_INPUT_CSS,
    NUMBER_INPUT_PREVIEW_CSS
  ],
})
export class NumberInputPreview {
  protected changeValue(
    input: HTMLInputElement,
    direction: -1 | 1
  ): void {
    if (input.disabled || input.readOnly) return

    const previousValue = input.value

    if (direction === 1) {
      input.stepUp()
    } else {
      input.stepDown()
    }

    if (input.value !== previousValue) {
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }
  }
}

export const NUMBER_INPUT_PRESET: ComponentPreset = {
  id: 'number-input',
  name: 'Number Input',
  description: 'A numeric input with custom increment and decrement controls.',
  subcategoryIds: ['functional'],

  html: NUMBER_INPUT_HTML,
  css: NUMBER_INPUT_CSS,
  javascript: NUMBER_INPUT_JS,
  previewComponent: NumberInputPreview,

  previewMinHeight: 220,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Button Background', hex: '#F4F4F5' },
    { name: 'Button Text', hex: '#52525B' },
    { name: 'Button Hover', hex: '#E0E7FF' },
    { name: 'Accent', hex: '#4F46E5' }
  ]
}