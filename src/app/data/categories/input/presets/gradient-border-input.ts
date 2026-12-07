import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const GRADIENT_BORDER_INPUT_HTML = `
<label class="gradient-border-field">
  <span class="gradient-border-field-label">Email address</span>

  <input
    type="email"
    class="gradient-border-input"
    name="email"
    placeholder="you@example.com"
    autocomplete="email"
  />
</label>
`

export const GRADIENT_BORDER_INPUT_CSS = `
.gradient-border-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.gradient-border-field-label {
  color: #ffffff;

  font-size: 0.875rem;
  font-weight: 500;
}

.gradient-border-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background:
    linear-gradient(#18181b, #18181b) padding-box,
    linear-gradient(
      110deg,
      #818cf8,
      #22d3ee,
      #c084fc
    ) border-box;

  color: #ffffff;

  border: 2px solid transparent;
  border-radius: 8px;

  font-family: inherit;
  font-size: 0.875rem;

  transition: box-shadow 200ms ease;
}

.gradient-border-input::placeholder {
  color: #a1a1aa;
}

.gradient-border-input:hover:not(:disabled) {
  box-shadow: 0 0 8px rgba(129, 140, 248, 0.2);
}

.gradient-border-input:focus {
  outline: 2px solid transparent;

  box-shadow:
    0 0 0 3px rgba(129, 140, 248, 0.15),
    0 0 18px rgba(129, 140, 248, 0.33);
}

.gradient-border-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .gradient-border-input {
    transition: none;
  }
}

@media (forced-colors: active) {
  .gradient-border-input {
    border-color: ButtonText;
  }

  .gradient-border-input:focus {
    outline: 2px solid Highlight;
    outline-offset: 2px;
  }
}
`

const GRADIENT_BORDER_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="light"])
  .gradient-border-field-label,
:host-context([data-preview-environment="checkerboard"])
  .gradient-border-field-label {
    color: #18181b;
}

:host-context([data-preview-environment="light"])
  .gradient-border-input:focus,
:host-context([data-preview-environment="checkerboard"])
  .gradient-border-input:focus {
    outline: 2px solid #4f46e5;
    outline-offset: 2px;
}
`

@Component({
  selector: 'app-gradient-border-input-preview',
  standalone: true,
  template: GRADIENT_BORDER_INPUT_HTML,
  styles: [
    GRADIENT_BORDER_INPUT_CSS,
    GRADIENT_BORDER_INPUT_PREVIEW_CSS
  ],
})
export class GradientBorderInputPreview {}

export const GRADIENT_BORDER_INPUT_PRESET: ComponentPreset = {
  id: 'gradient-border-input',
  name: 'Gradient Border Input',
  description: 'A dark input field with a colorful gradient border and a glowing focus effect.',
  subcategoryIds: ['styled'],

  html: GRADIENT_BORDER_INPUT_HTML,
  css: GRADIENT_BORDER_INPUT_CSS,
  previewComponent: GradientBorderInputPreview,

  previewMinHeight: 240,
  defaultPreviewEnvironmentId: 'dark',

  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text & Label', hex: '#FFFFFF' },
    { name: 'Placeholder', hex: '#A1A1AA' },
    { name: 'Gradient Indigo', hex: '#818CF8' },
    { name: 'Gradient Cyan', hex: '#22D3EE' },
    { name: 'Gradient Purple', hex: '#C084FC' }
  ],

  previewColorOverrides: {
    light: [
      { name: 'Background & Label', hex: '#18181B' },
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Placeholder', hex: '#A1A1AA' },
      { name: 'Gradient Indigo', hex: '#818CF8' },
      { name: 'Gradient Cyan', hex: '#22D3EE' },
      { name: 'Gradient Purple', hex: '#C084FC' },
      { name: 'Focus Outline', hex: '#4F46E5' }
    ],
    checkerboard: [
      { name: 'Background & Label', hex: '#18181B' },
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Placeholder', hex: '#A1A1AA' },
      { name: 'Gradient Indigo', hex: '#818CF8' },
      { name: 'Gradient Cyan', hex: '#22D3EE' },
      { name: 'Gradient Purple', hex: '#C084FC' },
      { name: 'Focus Outline', hex: '#4F46E5' }
    ]
  }
}