import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const CLEARABLE_INPUT_ICON = `
<svg
  width="18"
  height="18"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  aria-hidden="true"
>
  <path d="m18 6-12 12" />
  <path d="m6 6 12 12" />
</svg>
`

export const CLEARABLE_INPUT_HTML = `
<div class="clearable-field">
  <label class="clearable-field-label">
    <span>Project name</span>

    <input
      type="text"
      class="clearable-input"
      name="project-name"
      placeholder="Enter project name"
      autocomplete="off"
    />
  </label>

  <button
    type="button"
    class="clearable-button"
    aria-label="Clear input"
    title="Clear input"
  >
    ${CLEARABLE_INPUT_ICON}
  </button>
</div>
`

export const CLEARABLE_INPUT_CSS = `
.clearable-field {
  position: relative;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.clearable-field-label {
  display: flex;
  flex-direction: column;
  gap: 8px;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.clearable-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  height: 44px;
  padding: 0 44px 0 14px;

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

.clearable-input::placeholder {
  color: #71717a;
}

.clearable-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.clearable-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.clearable-button {
  position: absolute;
  right: 4px;
  bottom: 4px;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  padding: 0;

  background: transparent;
  color: #71717a;

  border: none;
  border-radius: 4px;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.clearable-button:hover {
  background: #f4f4f5;
  color: #18181b;
}

.clearable-button:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: -2px;
}

.clearable-field:has(.clearable-input:placeholder-shown)
  .clearable-button,
.clearable-field:has(.clearable-input:disabled)
  .clearable-button,
.clearable-field:has(.clearable-input:read-only)
  .clearable-button {
    visibility: hidden;
}

.clearable-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .clearable-input,
  .clearable-button {
    transition: none;
  }
}
`

export const CLEARABLE_INPUT_JS = `
document.querySelectorAll('.clearable-field').forEach(field => {
  const input = field.querySelector('.clearable-input');
  const button = field.querySelector('.clearable-button');

  if (!input || !button) return;

  button.addEventListener('click', () => {
    if (input.disabled || input.readOnly) return;

    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  });
});
`

const CLEARABLE_INPUT_PREVIEW_HTML = `
<div class="clearable-field">
  <label class="clearable-field-label">
    <span>Project name</span>

    <input
      #field
      type="text"
      class="clearable-input"
      name="project-name"
      placeholder="Enter project name"
      autocomplete="off"
    />
  </label>

  <button
    type="button"
    class="clearable-button"
    aria-label="Clear input"
    title="Clear input"
    (click)="clearInput(field)"
  >
    ${CLEARABLE_INPUT_ICON}
  </button>
</div>
`

const CLEARABLE_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .clearable-field-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-clearable-input-preview',
  standalone: true,
  template: CLEARABLE_INPUT_PREVIEW_HTML,
  styles: [
    CLEARABLE_INPUT_CSS,
    CLEARABLE_INPUT_PREVIEW_CSS
  ],
})
export class ClearableInputPreview {
  protected clearInput(input: HTMLInputElement): void {
    if (input.disabled || input.readOnly) return

    input.value = ''
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.focus()
  }
}

export const CLEARABLE_INPUT_PRESET: ComponentPreset = {
  id: 'clearable-input',
  name: 'Clearable Input',
  description: 'A text input with an automatic clear button and focus restoration.',
  subcategoryIds: ['functional'],

  html: CLEARABLE_INPUT_HTML,
  css: CLEARABLE_INPUT_CSS,
  javascript: CLEARABLE_INPUT_JS,
  previewComponent: ClearableInputPreview,

  previewMinHeight: 220,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder & Icon', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Hover Background', hex: '#F4F4F5' },
    { name: 'Focus', hex: '#4F46E5' }
  ]
}