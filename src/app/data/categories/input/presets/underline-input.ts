import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const UNDERLINE_INPUT_HTML = `
<label class="underline-field">
  <span class="underline-field-label">Email address</span>

  <input
    type="email"
    class="underline-input"
    name="email"
    placeholder="you@example.com"
    autocomplete="email"
  />
</label>
`

export const UNDERLINE_INPUT_CSS = `
.underline-field {
  display: flex;
  flex-direction: column;
  gap: 4px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.underline-field-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;

  transition: color 150ms ease;
}

.underline-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 0;

  background: transparent;
  color: #18181b;

  border: none;
  border-bottom: 1px solid #71717a;
  border-radius: 0;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.underline-input::placeholder {
  color: #71717a;
}

.underline-input:hover:not(:disabled) {
  border-color: #18181b;
}

.underline-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 1px 0 #4f46e5;
}

.underline-field:focus-within .underline-field-label {
  color: #4f46e5;
}

.underline-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .underline-input,
  .underline-field-label {
    transition: none;
  }
}
`

const UNDERLINE_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .underline-field-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .underline-input {
    color: #ffffff;
    border-color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .underline-input::placeholder {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .underline-input:hover:not(:disabled) {
    border-color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .underline-input:focus {
    border-color: #818cf8;
    box-shadow: 0 1px 0 #818cf8;
}

:host-context([data-preview-environment="dark"])
  .underline-field:focus-within .underline-field-label {
    color: #818cf8;
}
`

@Component({
  selector: 'app-underline-input-preview',
  standalone: true,
  template: UNDERLINE_INPUT_HTML,
  styles: [
    UNDERLINE_INPUT_CSS,
    UNDERLINE_INPUT_PREVIEW_CSS
  ],
})
export class UnderlineInputPreview {}

export const UNDERLINE_INPUT_PRESET: ComponentPreset = {
  id: 'underline-input',
  name: 'Underline Input',
  description: 'A minimal input with a bottom border and a reactive label.',
  subcategoryIds: ['essential'],

  html: UNDERLINE_INPUT_HTML,
  css: UNDERLINE_INPUT_CSS,
  previewComponent: UnderlineInputPreview,

  defaultPreviewEnvironmentId: 'light',

  previewMinHeight: 220,

  previewColors: [
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder & Border', hex: '#71717A' },
    { name: 'Focus', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Placeholder & Border', hex: '#A1A1AA' },
      { name: 'Focus', hex: '#818CF8' }
    ]
  }
}