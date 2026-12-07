import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const OUTLINE_INPUT_HTML = `
<label class="outline-field">
  <span class="outline-field-label">Username</span>

  <input
    type="text"
    class="outline-input"
    name="username"
    placeholder="Enter your username"
    autocomplete="username"
  />
</label>
`

export const OUTLINE_INPUT_CSS = `
.outline-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.outline-field-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 600;
}

.outline-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: transparent;
  color: #18181b;

  border: 1px solid #18181b;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.outline-input::placeholder {
  color: #71717a;
}

.outline-input:hover:not(:disabled) {
  border-color: #6366f1;
}

.outline-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 1px #4f46e5;
}

.outline-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .outline-input {
    transition: none;
  }
}
`

const OUTLINE_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .outline-field-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .outline-input {
    color: #ffffff;
    border-color: #d4d4d8;
}

:host-context([data-preview-environment="dark"])
  .outline-input::placeholder {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .outline-input:hover:not(:disabled) {
    border-color: #a5b4fc;
}

:host-context([data-preview-environment="dark"])
  .outline-input:focus {
    border-color: #818cf8;
    box-shadow: 0 0 0 1px #818cf8;
}
`

@Component({
  selector: 'app-outline-input-preview',
  standalone: true,
  template: OUTLINE_INPUT_HTML,
  styles: [
    OUTLINE_INPUT_CSS,
    OUTLINE_INPUT_PREVIEW_CSS
  ],
})
export class OutlineInputPreview {}

export const OUTLINE_INPUT_PRESET: ComponentPreset = {
  id: 'outline-input',
  name: 'Outline Input',
  description: 'A transparent input field with a distinctive outline.',
  subcategoryIds: ['essential'],

  html: OUTLINE_INPUT_HTML,
  css: OUTLINE_INPUT_CSS,
  previewComponent: OutlineInputPreview,

  previewMinHeight: 220,

  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Text & Border', hex: '#18181B' },
    { name: 'Placeholder', hex: '#71717A' },
    { name: 'Hover', hex: '#6366F1' },
    { name: 'Focus', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Placeholder', hex: '#A1A1AA' },
      { name: 'Hover', hex: '#A5B4FC' },
      { name: 'Focus', hex: '#818CF8' }
    ]
  }
}