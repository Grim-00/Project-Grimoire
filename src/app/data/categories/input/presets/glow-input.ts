import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const GLOW_INPUT_HTML = `
<label class="glow-field">
  <span class="glow-field-label">
    Access key
  </span>

  <input
    type="text"
    class="glow-input"
    name="access-key"
    placeholder="Enter your key"
    autocomplete="off"
  />
</label>
`

export const GLOW_INPUT_CSS = `
.glow-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.glow-field-label {
  color: #d4d4d8;

  font-size: 0.875rem;
  font-weight: 500;

  transition: color 300ms ease;
}

.glow-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: #09090b;
  color: #ffffff;

  border: 1px solid #52525b;
  border-radius: 8px;

  font-family: inherit;
  font-size: 0.875rem;

  caret-color: #a5b4fc;

  transition:
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.glow-input::placeholder {
  color: #a1a1aa;
}

.glow-input:hover:not(:disabled) {
  border-color: #818cf8;
}

.glow-input:focus {
  outline: 2px solid transparent;

  border-color: #818cf8;

  box-shadow:
    0 0 0 3px rgba(99, 102, 241, 0.15),
    0 0 20px rgba(99, 102, 241, 0.33);
}

.glow-field:focus-within .glow-field-label {
  color: #a5b4fc;
}

.glow-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .glow-input,
  .glow-field-label {
    transition: none;
  }
}
`

const GLOW_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="light"])
  .glow-field-label,
:host-context([data-preview-environment="checkerboard"])
  .glow-field-label {
    color: #18181b;
}

:host-context([data-preview-environment="light"])
  .glow-field:focus-within .glow-field-label,
:host-context([data-preview-environment="checkerboard"])
  .glow-field:focus-within .glow-field-label {
    color: #4f46e5;
}

:host-context([data-preview-environment="light"])
  .glow-input:focus,
:host-context([data-preview-environment="checkerboard"])
  .glow-input:focus {
    outline: 2px solid #4f46e5;
    outline-offset: 2px;
}
`

const GLOW_INPUT_LIGHT_COLORS = [
  { name: 'Background', hex: '#09090B' },
  { name: 'Text', hex: '#FFFFFF' },
  { name: 'Label', hex: '#18181B' },
  { name: 'Placeholder', hex: '#A1A1AA' },
  { name: 'Border', hex: '#52525B' },
  { name: 'Focus Border', hex: '#818CF8' },
  { name: 'Focus Label', hex: '#4F46E5' },
  { name: 'Caret', hex: '#A5B4FC' },
  { name: 'Glow', hex: '#6366F154' }
]

@Component({
  selector: 'app-glow-input-preview',
  standalone: true,
  template: GLOW_INPUT_HTML,
  styles: [
    GLOW_INPUT_CSS,
    GLOW_INPUT_PREVIEW_CSS
  ],
})
export class GlowInputPreview {}

export const GLOW_INPUT_PRESET: ComponentPreset = {
  id: 'glow-input',
  name: 'Glow Input',
  description: 'A dark input with a luminous focus effect and a custom caret color.',
  subcategoryIds: ['animated', 'styled'],

  html: GLOW_INPUT_HTML,
  css: GLOW_INPUT_CSS,
  previewComponent: GlowInputPreview,

  previewMinHeight: 240,
  defaultPreviewEnvironmentId: 'dark',

  previewColors: [
    { name: 'Background', hex: '#09090B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Label', hex: '#D4D4D8' },
    { name: 'Placeholder', hex: '#A1A1AA' },
    { name: 'Border', hex: '#52525B' },
    { name: 'Focus Border', hex: '#818CF8' },
    { name: 'Focus Label & Caret', hex: '#A5B4FC' },
    { name: 'Glow', hex: '#6366F154' }
  ],

  previewColorOverrides: {
    light: GLOW_INPUT_LIGHT_COLORS,
    checkerboard: GLOW_INPUT_LIGHT_COLORS
  }
}