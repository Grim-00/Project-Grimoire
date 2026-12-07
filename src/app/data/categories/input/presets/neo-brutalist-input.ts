import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { SAND_ENVIRONMENT } from '../../../preview-environemnts'

export const NEO_BRUTALIST_INPUT_HTML = `
<label class="neo-brutalist-field">
  <span class="neo-brutalist-field-label">Username</span>

  <input
    type="text"
    class="neo-brutalist-input"
    name="username"
    placeholder="Enter username"
    autocomplete="username"
  />
</label>
`

export const NEO_BRUTALIST_INPUT_CSS = `
.neo-brutalist-field {
  display: flex;
  flex-direction: column;
  gap: 10px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.neo-brutalist-field-label {
  color: #171717;

  font-size: 0.875rem;
  font-weight: 900;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.neo-brutalist-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: #facc15;
  color: #171717;

  border: 2px solid #171717;
  border-radius: 2px;

  box-shadow: 4px 4px 0 #171717;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  transition:
    background 150ms ease,
    transform 150ms ease,
    box-shadow 150ms ease;
}

.neo-brutalist-input::placeholder {
  color: #404040;
}

.neo-brutalist-input:hover:not(:disabled) {
  background: #fde047;
}

.neo-brutalist-input:focus {
  outline: 2px solid transparent;

  background: #ffffff;

  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #171717;
}

.neo-brutalist-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .neo-brutalist-input {
    transition: none;
  }

  .neo-brutalist-input:focus {
    transform: none;
    box-shadow: 4px 4px 0 #171717;
    outline: 2px dashed #171717;
    outline-offset: 3px;
  }
}
`

const NEO_BRUTALIST_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .neo-brutalist-field-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .neo-brutalist-input {
    box-shadow: 4px 4px 0 #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .neo-brutalist-input:focus {
    box-shadow: 6px 6px 0 #a1a1aa;
}

@media (prefers-reduced-motion: reduce) {
  :host-context([data-preview-environment="dark"])
    .neo-brutalist-input:focus {
      box-shadow: 4px 4px 0 #a1a1aa;
      outline-color: #ffffff;
  }
}
`

@Component({
  selector: 'app-neo-brutalist-input-preview',
  standalone: true,
  template: NEO_BRUTALIST_INPUT_HTML,
  styles: [
    NEO_BRUTALIST_INPUT_CSS,
    NEO_BRUTALIST_INPUT_PREVIEW_CSS
  ],
})
export class NeoBrutalistInputPreview {}

export const NEO_BRUTALIST_INPUT_PRESET: ComponentPreset = {
  id: 'neo-brutalist-input',
  name: 'Neo-brutalist Input',
  description: 'A bold input field with thick borders, hard shadows and tactile focus effects.',
  subcategoryIds: ['styled'],

  html: NEO_BRUTALIST_INPUT_HTML,
  css: NEO_BRUTALIST_INPUT_CSS,
  previewComponent: NeoBrutalistInputPreview,

  previewMinHeight: 240,
  defaultPreviewEnvironmentId: 'sand',

  previewEnvironments: [
    SAND_ENVIRONMENT
  ],

  previewColors: [
    { name: 'Background', hex: '#FACC15' },
    { name: 'Hover Background', hex: '#FDE047' },
    { name: 'Text & Border', hex: '#171717' },
    { name: 'Placeholder', hex: '#404040' },
    { name: 'Focus Background', hex: '#FFFFFF' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background', hex: '#FACC15' },
      { name: 'Hover Background', hex: '#FDE047' },
      { name: 'Text & Border', hex: '#171717' },
      { name: 'Placeholder', hex: '#404040' },
      { name: 'Focus Background & Label', hex: '#FFFFFF' },
      { name: 'Shadow', hex: '#A1A1AA' }
    ]
  }
}