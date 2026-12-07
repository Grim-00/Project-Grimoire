import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const FILLED_INPUT_HTML = `
<label class="filled-field">
  <span class="filled-field-label">Full name</span>

  <input
    type="text"
    class="filled-input"
    name="full-name"
    placeholder="Enter your full name"
    autocomplete="name"
  />
</label>
`

export const FILLED_INPUT_CSS = `
.filled-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.filled-field-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;
}

.filled-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: #e4e4e7;
  color: #18181b;

  border: 1px solid transparent;
  border-radius: 8px;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    background 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.filled-input::placeholder {
  color: #52525b;
}

.filled-input:hover:not(:disabled) {
  background: #d4d4d8;
}

.filled-input:focus {
  outline: 2px solid transparent;

  background: #ffffff;
  border-color: #4f46e5;

  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.filled-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .filled-input {
    transition: none;
  }
}
`

const FILLED_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .filled-field-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-filled-input-preview',
  standalone: true,
  template: FILLED_INPUT_HTML,
  styles: [
    FILLED_INPUT_CSS,
    FILLED_INPUT_PREVIEW_CSS
  ],
})
export class FilledInputPreview {}

export const FILLED_INPUT_PRESET: ComponentPreset = {
  id: 'filled-input',
  name: 'Filled Input',
  description: 'A soft filled input with a clean and minimal appearance.',
  subcategoryIds: ['essential'],

  html: FILLED_INPUT_HTML,
  css: FILLED_INPUT_CSS,
  previewComponent: FilledInputPreview,

  previewMinHeight: 220,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#E4E4E7' },
    { name: 'Hover Background', hex: '#D4D4D8' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder', hex: '#52525B' },
    { name: 'Focus Background', hex: '#FFFFFF' },
    { name: 'Focus Border', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background', hex: '#E4E4E7' },
      { name: 'Hover Background', hex: '#D4D4D8' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Placeholder', hex: '#52525B' },
      { name: 'Label & Focus Background', hex: '#FFFFFF' },
      { name: 'Focus Border', hex: '#4F46E5' }
    ]
  }
}