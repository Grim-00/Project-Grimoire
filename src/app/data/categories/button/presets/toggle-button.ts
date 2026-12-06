import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const TOGGLE_BUTTON_HTML = `
<button
  type="button"
  class="toggle-button"
  aria-pressed="false"
>
  <span class="toggle-indicator" aria-hidden="true"></span>
  Toggle
</button>
`

export const TOGGLE_BUTTON_CSS = `
.toggle-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 24px;

  background: #e4e4e7;
  color: #18181b;

  border: none;
  border-radius: 6px;
  cursor: pointer;

  transition: background 150ms ease,
              color 150ms ease;
}

.toggle-indicator {
  width: 10px;
  height: 10px;

  border: 1px solid currentColor;
  border-radius: 50%;
}

.toggle-button:hover {
  background: #d4d4d8;
}

.toggle-button[aria-pressed="true"] {
  background: #18181b;
  color: #ffffff;
}

.toggle-button[aria-pressed="true"] .toggle-indicator {
  background: #4ade80;
  border-color: #4ade80;
}

.toggle-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .toggle-button {
    transition: none;
  }
}
`

export const TOGGLE_BUTTON_JS = `
document.querySelectorAll('.toggle-button').forEach(button => {
  button.addEventListener('click', () => {
    const pressed = button.getAttribute('aria-pressed') === 'true';

    button.setAttribute('aria-pressed', String(!pressed));
  });
});
`

@Component({
  selector: 'app-toggle-button-preview',
  template: `
    <button
      type="button"
      class="toggle-button"
      [attr.aria-pressed]="active()"
      (click)="toggle()"
    >
      <span class="toggle-indicator" aria-hidden="true"></span>
      Toggle
    </button>
  `,
  styles: [TOGGLE_BUTTON_CSS],
})
export class ToggleButtonPreview {
  protected readonly active = signal(false)

  protected toggle(): void {
    this.active.update(value => !value)
  }
}

export const TOGGLE_BUTTON_PRESET: ComponentPreset = {
  id: 'toggle-button',
  name: 'Toggle Button',
  description: 'A button that switches between active and inactive states.',
  subcategoryIds: ['functional'],
  html: TOGGLE_BUTTON_HTML,
  css: TOGGLE_BUTTON_CSS,
  javascript: TOGGLE_BUTTON_JS,
  previewComponent: ToggleButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#E4E4E7' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Hover', hex: '#D4D4D8' },
    { name: 'Active Background', hex: '#18181B' },
    { name: 'Active Text', hex: '#FFFFFF' },
    { name: 'Indicator', hex: '#4ADE80' },
    { name: 'Focus', hex: '#71717A' }
  ]
}