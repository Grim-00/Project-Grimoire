import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const FLOATING_LABEL_INPUT_HTML = `
<label class="floating-label-field">
  <input
    type="email"
    class="floating-label-input"
    name="email"
    placeholder=" "
    autocomplete="email"
  />

  <span class="floating-label-text">
    Email address
  </span>
</label>
`

export const FLOATING_LABEL_INPUT_CSS = `
.floating-label-field {
  position: relative;

  display: block;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.floating-label-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 15px 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #a1a1aa;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.floating-label-text {
  position: absolute;

  top: 50%;
  left: 10px;

  padding: 0 4px;

  color: #71717a;

  font-size: 0.875rem;
  font-weight: 500;

  transform: translateY(-50%);

  pointer-events: none;

  transition:
    top 200ms ease,
    font-size 200ms ease,
    color 200ms ease;
}

.floating-label-input:hover:not(:disabled) {
  border-color: #71717a;
}

.floating-label-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;

  box-shadow: 0 0 0 1px #4f46e5;
}

.floating-label-input:focus + .floating-label-text,
.floating-label-input:not(:placeholder-shown) + .floating-label-text {
  top: 0;

  background: #ffffff;
  color: #52525b;

  font-size: 0.6875rem;
}

.floating-label-input:focus + .floating-label-text {
  color: #4f46e5;
}

.floating-label-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.floating-label-input:disabled + .floating-label-text {
  opacity: 0.5;
}

@media (prefers-reduced-motion: reduce) {
  .floating-label-input,
  .floating-label-text {
    transition: none;
  }
}
`

const FLOATING_LABEL_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .floating-label-input {
    background: #18181b;
    color: #ffffff;
    border-color: #71717a;
}

:host-context([data-preview-environment="dark"])
  .floating-label-text {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .floating-label-input:focus {
    border-color: #818cf8;
    box-shadow: 0 0 0 1px #818cf8;
}

:host-context([data-preview-environment="dark"])
  .floating-label-input:focus + .floating-label-text,
:host-context([data-preview-environment="dark"])
  .floating-label-input:not(:placeholder-shown) + .floating-label-text {
    background: #18181b;
    color: #d4d4d8;
}

:host-context([data-preview-environment="dark"])
  .floating-label-input:focus + .floating-label-text {
    color: #818cf8;
}
`

@Component({
  selector: 'app-floating-label-input-preview',
  standalone: true,
  template: FLOATING_LABEL_INPUT_HTML,
  styles: [
    FLOATING_LABEL_INPUT_CSS,
    FLOATING_LABEL_INPUT_PREVIEW_CSS
  ],
})
export class FloatingLabelInputPreview {}

export const FLOATING_LABEL_INPUT_PRESET: ComponentPreset = {
  id: 'floating-label-input',
  name: 'Floating Label Input',
  description: 'An input field with an animated floating label.',
  subcategoryIds: ['animated'],

  html: FLOATING_LABEL_INPUT_HTML,
  css: FLOATING_LABEL_INPUT_CSS,
  previewComponent: FloatingLabelInputPreview,

  previewMinHeight: 220,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Label', hex: '#71717A' },
    { name: 'Floating Label', hex: '#52525B' },
    { name: 'Border', hex: '#A1A1AA' },
    { name: 'Focus', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background', hex: '#18181B' },
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Label', hex: '#A1A1AA' },
      { name: 'Floating Label', hex: '#D4D4D8' },
      { name: 'Border', hex: '#71717A' },
      { name: 'Focus', hex: '#818CF8' }
    ]
  }
}