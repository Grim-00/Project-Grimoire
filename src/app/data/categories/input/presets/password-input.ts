import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const PASSWORD_INPUT_ICONS = `
<svg
  width="18"
  height="18"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
  <circle cx="12" cy="12" r="3" />

  <path class="password-eye-slash" d="m3 3 18 18" />
</svg>
`

export const PASSWORD_INPUT_HTML = `
<div class="password-field">
  <label class="password-field-label">
    <span>Password</span>

    <input
      type="password"
      class="password-input"
      name="password"
      placeholder="Enter your password"
      autocomplete="current-password"
    />
  </label>

  <button
    type="button"
    class="password-toggle"
    aria-label="Show password"
    aria-pressed="false"
  >
    ${PASSWORD_INPUT_ICONS}
  </button>
</div>
`

export const PASSWORD_INPUT_CSS = `
.password-field {
  position: relative;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.password-field-label {
  display: flex;
  flex-direction: column;
  gap: 8px;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.password-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  height: 44px;
  padding: 0 44px 0 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.password-input::placeholder {
  color: #71717a;
}

.password-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.password-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.password-toggle {
  position: absolute;
  right: 4px;
  bottom: 4px;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  padding: 0;

  background: transparent;
  color: #71717a;

  border: none;
  border-radius: 4px;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.password-toggle:hover {
  background: #f4f4f5;
  color: #18181b;
}

.password-toggle:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: -2px;
}

.password-eye-slash {
  display: none;
}

.password-toggle[aria-pressed="true"] {
  color: #4f46e5;
}

.password-toggle[aria-pressed="true"] .password-eye-slash {
  display: block;
}

.password-input:disabled,
.password-toggle:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .password-input,
  .password-toggle {
    transition: none;
  }
}
`

export const PASSWORD_INPUT_JS = `
document.querySelectorAll('.password-field').forEach(field => {
  const input = field.querySelector('.password-input');
  const toggle = field.querySelector('.password-toggle');

  if (!input || !toggle) return;

  toggle.addEventListener('click', () => {
    const visible = input.type === 'password';

    input.type = visible ? 'text' : 'password';

    toggle.setAttribute('aria-pressed', String(visible));
  });
});
`

const PASSWORD_INPUT_PREVIEW_HTML = `
<div class="password-field">
  <label class="password-field-label">
    <span>Password</span>

    <input
      [type]="visible() ? 'text' : 'password'"
      class="password-input"
      name="password"
      placeholder="Enter your password"
      autocomplete="off"
    />
  </label>

  <button
    type="button"
    class="password-toggle"
    aria-label="Show password"
    [attr.aria-pressed]="visible()"
    (click)="toggleVisibility()"
  >
    ${PASSWORD_INPUT_ICONS}
  </button>
</div>
`

const PASSWORD_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .password-field-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-password-input-preview',
  standalone: true,
  template: PASSWORD_INPUT_PREVIEW_HTML,
  styles: [
    PASSWORD_INPUT_CSS,
    PASSWORD_INPUT_PREVIEW_CSS
  ],
})
export class PasswordInputPreview {
  protected readonly visible = signal(false)

  protected toggleVisibility(): void {
    this.visible.update(value => !value)
  }
}

export const PASSWORD_INPUT_PRESET: ComponentPreset = {
  id: 'password-input',
  name: 'Password Input',
  description: 'A password field with an accessible visibility toggle.',
  subcategoryIds: ['functional'],

  html: PASSWORD_INPUT_HTML,
  css: PASSWORD_INPUT_CSS,
  javascript: PASSWORD_INPUT_JS,
  previewComponent: PasswordInputPreview,

  previewMinHeight: 220,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder & Icon', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Hover Background', hex: '#F4F4F5' },
    { name: 'Accent', hex: '#4F46E5' }
  ]
}