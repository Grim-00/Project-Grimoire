import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const TEXT_INPUT_HTML = `
<label class="text-field">
  <span class="text-field-label">Email address</span>

  <input
    type="email"
    class="text-input"
    name="email"
    placeholder="you@example.com"
    autocomplete="email"
  />
</label>
`

export const TEXT_INPUT_CSS = `
.text-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.text-field-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;
}

.text-input {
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

.text-input::placeholder {
  color: #71717a;
}

.text-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.text-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.text-input:disabled {
  background: #f4f4f5;
  opacity: 0.65;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .text-input {
    transition: none;
  }
}
`

const TEXT_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .text-field-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-text-input-preview',
  standalone: true,
  template: TEXT_INPUT_HTML,
  styles: [
    TEXT_INPUT_CSS,
    TEXT_INPUT_PREVIEW_CSS
  ],
})
export class TextInputPreview {}

export const TEXT_INPUT_PRESET: ComponentPreset = {
  id: 'text-input',
  name: 'Text Input',
  description: 'A clean text field with accessible labels and focus states.',
  subcategoryIds: ['essential'],

  html: TEXT_INPUT_HTML,
  css: TEXT_INPUT_CSS,
  previewComponent: TextInputPreview,

  previewMinHeight: 220,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Focus', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Placeholder', hex: '#71717A' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Focus', hex: '#4F46E5' }
    ]
  }
}