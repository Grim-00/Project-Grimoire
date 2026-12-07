import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { AURORA_ENVIRONMENT, SUNSET_ENVIRONMENT } from '../../../preview-environemnts'

export const GLASS_INPUT_HTML = `
<label class="glass-field">
  <span class="glass-field-label">Email address</span>

  <input
    type="email"
    class="glass-input"
    name="email"
    placeholder="you@example.com"
    autocomplete="email"
  />
</label>
`

export const GLASS_INPUT_CSS = `
.glass-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.glass-field-label {
  color: #ffffff;

  font-size: 0.875rem;
  font-weight: 600;
}

.glass-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: rgba(23, 21, 45, 0.65);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;

  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    background 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.glass-input::placeholder {
  color: #e2e8f0;
}

.glass-input:hover:not(:disabled) {
  border-color: rgba(255, 255, 255, 0.6);
}

.glass-input:focus {
  outline: 2px solid transparent;

  background: rgba(23, 21, 45, 0.8);
  border-color: #ffffff;

  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.15);
}

.glass-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .glass-input {
    transition: none;
  }
}
`

const GLASS_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="light"])
  .glass-field-label,
:host-context([data-preview-environment="checkerboard"])
  .glass-field-label {
    color: #18181b;
}

:host-context([data-preview-environment="light"])
  .glass-input:focus,
:host-context([data-preview-environment="checkerboard"])
  .glass-input:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}
`

@Component({
  selector: 'app-glass-input-preview',
  standalone: true,
  template: GLASS_INPUT_HTML,
  styles: [
    GLASS_INPUT_CSS,
    GLASS_INPUT_PREVIEW_CSS
  ],
})
export class GlassInputPreview {}

export const GLASS_INPUT_PRESET: ComponentPreset = {
  id: 'glass-input',
  name: 'Glass Input',
  description: 'A translucent input field with glassmorphism and background blur.',
  subcategoryIds: ['styled'],

  html: GLASS_INPUT_HTML,
  css: GLASS_INPUT_CSS,
  previewComponent: GlassInputPreview,

  previewMinHeight: 240,
  defaultPreviewEnvironmentId: 'aurora',

  previewEnvironments: [
    AURORA_ENVIRONMENT,
    SUNSET_ENVIRONMENT
  ],

  previewColors: [
    { name: 'Background', hex: '#17152DA6' },
    { name: 'Focus Background', hex: '#17152DCC' },
    { name: 'Text & Label', hex: '#FFFFFF' },
    { name: 'Placeholder', hex: '#E2E8F0' },
    { name: 'Border', hex: '#FFFFFF59' }
  ],

  previewColorOverrides: {
    light: [
      { name: 'Background', hex: '#17152DA6' },
      { name: 'Focus Background', hex: '#17152DCC' },
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Label', hex: '#18181B' },
      { name: 'Placeholder', hex: '#E2E8F0' },
      { name: 'Border', hex: '#FFFFFF59' },
      { name: 'Focus Border', hex: '#4F46E5' }
    ],
    checkerboard: [
      { name: 'Background', hex: '#17152DA6' },
      { name: 'Focus Background', hex: '#17152DCC' },
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Label', hex: '#18181B' },
      { name: 'Placeholder', hex: '#E2E8F0' },
      { name: 'Border', hex: '#FFFFFF59' },
      { name: 'Focus Border', hex: '#4F46E5' }
    ]
  }
}