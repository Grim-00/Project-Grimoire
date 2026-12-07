import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const ANIMATED_UNDERLINE_INPUT_HTML = `
<label class="animated-underline-field">
  <span class="animated-underline-label">
    Username
  </span>

  <input
    type="text"
    class="animated-underline-input"
    name="username"
    placeholder="Enter your username"
    autocomplete="username"
  />
</label>
`

export const ANIMATED_UNDERLINE_INPUT_CSS = `
.animated-underline-field {
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 4px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.animated-underline-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;

  transition: color 200ms ease;
}

.animated-underline-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 0;

  background: transparent;
  color: #18181b;

  border: none;
  border-bottom: 1px solid #a1a1aa;
  border-radius: 0;

  font-family: inherit;
  font-size: 0.875rem;

  transition: border-color 200ms ease;
}

.animated-underline-input::placeholder {
  color: #71717a;
}

.animated-underline-input:hover:not(:disabled) {
  border-color: #52525b;
}

.animated-underline-input:focus {
  outline: 2px solid transparent;
}

.animated-underline-field::after {
  content: '';

  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;

  height: 2px;

  background: #4f46e5;

  transform: scaleX(0);
  transform-origin: center;

  pointer-events: none;

  transition: transform 250ms ease;
}

.animated-underline-field:focus-within::after {
  transform: scaleX(1);
}

.animated-underline-field:focus-within
  .animated-underline-label {
    color: #4f46e5;
}

.animated-underline-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .animated-underline-field::after,
  .animated-underline-label,
  .animated-underline-input {
    transition: none;
  }
}
`

const ANIMATED_UNDERLINE_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .animated-underline-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .animated-underline-input {
    color: #ffffff;
    border-color: #71717a;
}

:host-context([data-preview-environment="dark"])
  .animated-underline-input::placeholder {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .animated-underline-input:hover:not(:disabled) {
    border-color: #d4d4d8;
}

:host-context([data-preview-environment="dark"])
  .animated-underline-field::after {
    background: #818cf8;
}

:host-context([data-preview-environment="dark"])
  .animated-underline-field:focus-within
  .animated-underline-label {
    color: #818cf8;
}
`

@Component({
  selector: 'app-animated-underline-input-preview',
  standalone: true,
  template: ANIMATED_UNDERLINE_INPUT_HTML,
  styles: [
    ANIMATED_UNDERLINE_INPUT_CSS,
    ANIMATED_UNDERLINE_INPUT_PREVIEW_CSS
  ],
})
export class AnimatedUnderlineInputPreview {}

export const ANIMATED_UNDERLINE_INPUT_PRESET: ComponentPreset = {
  id: 'animated-underline-input',
  name: 'Animated Underline Input',
  description: 'A minimal input with an animated underline that expands on focus.',
  subcategoryIds: ['animated'],

  html: ANIMATED_UNDERLINE_INPUT_HTML,
  css: ANIMATED_UNDERLINE_INPUT_CSS,
  previewComponent: AnimatedUnderlineInputPreview,

  defaultPreviewEnvironmentId: 'light',

  previewMinHeight: 220,

  previewColors: [
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder', hex: '#71717A' },
    { name: 'Border', hex: '#A1A1AA' },
    { name: 'Hover Border', hex: '#52525B' },
    { name: 'Accent', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Text', hex: '#FFFFFF' },
      { name: 'Placeholder', hex: '#A1A1AA' },
      { name: 'Border', hex: '#71717A' },
      { name: 'Hover Border', hex: '#D4D4D8' },
      { name: 'Accent', hex: '#818CF8' }
    ]
  }
}