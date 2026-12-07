import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const VALIDATION_INPUT_HTML = `
<div class="validation-field" data-state="neutral">
  <label class="validation-label">
    <span>Email address</span>

    <span class="validation-wrapper">
      <input
        type="email"
        class="validation-input"
        name="email"
        placeholder="you@example.com"
        autocomplete="email"
        required
      />

      <span class="validation-icon" aria-hidden="true">
        <svg
          class="validation-success-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </svg>

        <svg
          class="validation-error-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5" />
          <path d="M12 16h.01" />
        </svg>
      </span>
    </span>
  </label>

  <p class="validation-message" aria-live="polite">
    Enter your email address.
  </p>
</div>
`

export const VALIDATION_INPUT_CSS = `
.validation-field {
  display: flex;
  flex-direction: column;
  gap: 7px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.validation-label {
  display: flex;
  flex-direction: column;
  gap: 8px;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.validation-wrapper {
  position: relative;
  display: block;
}

.validation-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  height: 44px;
  padding: 0 42px 0 14px;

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

.validation-input::placeholder {
  color: #71717a;
}

.validation-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.validation-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.validation-icon {
  position: absolute;
  top: 50%;
  right: 12px;

  display: flex;
  align-items: center;

  transform: translateY(-50%);
  pointer-events: none;
}

.validation-icon svg {
  display: none;
}

.validation-message {
  min-height: 1.5em;
  margin: 0;

  color: #71717a;
  font-size: 0.75rem;
  line-height: 1.5;
}

/* Success state */

.validation-field[data-state="success"] .validation-input {
  border-color: #16a34a;
}

.validation-field[data-state="success"] .validation-input:focus {
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.15);
}

.validation-field[data-state="success"] .validation-success-icon {
  display: block;
  color: #15803d;
}

.validation-field[data-state="success"] .validation-message {
  color: #15803d;
}

/* Error state */

.validation-field[data-state="error"] .validation-input {
  border-color: #dc2626;
}

.validation-field[data-state="error"] .validation-input:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12);
}

.validation-field[data-state="error"] .validation-error-icon {
  display: block;
  color: #dc2626;
}

.validation-field[data-state="error"] .validation-message {
  color: #dc2626;
}

.validation-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .validation-input {
    transition: none;
  }
}
`

export const VALIDATION_INPUT_JS = `
(() => {
  let nextId = 0;

  document.querySelectorAll('.validation-field').forEach(field => {
    const input = field.querySelector('.validation-input');
    const message = field.querySelector('.validation-message');

    if (!input || !message) return;

    let messageId;

    do {
      messageId = 'validation-message-' + nextId++;
    } while (document.getElementById(messageId));

    message.id = messageId;
    input.setAttribute('aria-describedby', messageId);

    let touched = false;

    function validate() {
      let state = 'success';
      let text = 'Valid email format.';

      if (input.validity.valueMissing) {
        state = 'error';
        text = 'Email address is required.';
      } else if (!input.validity.valid) {
        state = 'error';
        text = 'Please enter a valid email address.';
      }

      field.dataset.state = state;

      input.setAttribute(
        'aria-invalid',
        String(state === 'error')
      );

      if (message.textContent !== text) {
        message.textContent = text;
      }
    }

    function touch() {
      touched = true;
      validate();
    }

    input.addEventListener('blur', touch);
    input.addEventListener('invalid', touch);

    input.addEventListener('input', () => {
      if (touched) validate();
    });
  });
})();
`

const VALIDATION_INPUT_PREVIEW_HTML = `
<div
  class="validation-field"
  [attr.data-state]="state().kind"
>
  <label class="validation-label">
    <span>Email address</span>

    <span class="validation-wrapper">
      <input
        #field
        type="email"
        class="validation-input"
        name="email"
        placeholder="you@example.com"
        autocomplete="off"
        required
        [attr.aria-describedby]="messageId"
        [attr.aria-invalid]="state().kind === 'error'"
        (blur)="touch(field)"
        (invalid)="touch(field)"
        (input)="onInput(field)"
      />

      <span class="validation-icon" aria-hidden="true">
        <svg
          class="validation-success-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </svg>

        <svg
          class="validation-error-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5" />
          <path d="M12 16h.01" />
        </svg>
      </span>
    </span>
  </label>

  <p
    class="validation-message"
    [id]="messageId"
    aria-live="polite"
  >
    {{ state().message }}
  </p>
</div>
`

const VALIDATION_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .validation-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .validation-message {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .validation-field[data-state="success"] .validation-message {
    color: #4ade80;
}

:host-context([data-preview-environment="dark"])
  .validation-field[data-state="error"] .validation-message {
    color: #f87171;
}
`

type ValidationState = {
  kind: 'neutral' | 'success' | 'error'
  message: string
}

let validationInputInstance = 0

@Component({
  selector: 'app-validation-input-preview',
  standalone: true,
  template: VALIDATION_INPUT_PREVIEW_HTML,
  styles: [
    VALIDATION_INPUT_CSS,
    VALIDATION_INPUT_PREVIEW_CSS
  ],
})
export class ValidationInputPreview {
  protected readonly messageId =
    'grimoire-validation-' + validationInputInstance++

  private touched = false

  protected readonly state = signal<ValidationState>({
    kind: 'neutral',
    message: 'Enter your email address.'
  })

  protected touch(input: HTMLInputElement): void {
    this.touched = true
    this.validate(input)
  }

  protected onInput(input: HTMLInputElement): void {
    if (this.touched) {
      this.validate(input)
    }
  }

  private validate(input: HTMLInputElement): void {
    if (input.validity.valueMissing) {
      this.state.set({
        kind: 'error',
        message: 'Email address is required.'
      })

      return
    }

    if (!input.validity.valid) {
      this.state.set({
        kind: 'error',
        message: 'Please enter a valid email address.'
      })

      return
    }

    this.state.set({
      kind: 'success',
      message: 'Valid email format.'
    })
  }
}

export const VALIDATION_INPUT_PRESET: ComponentPreset = {
  id: 'validation-input',
  name: 'Validation Input',
  description: 'An input field with dynamic validation states and accessible feedback.',
  subcategoryIds: ['validation', 'functional'],

  html: VALIDATION_INPUT_HTML,
  css: VALIDATION_INPUT_CSS,
  javascript: VALIDATION_INPUT_JS,
  previewComponent: ValidationInputPreview,

  previewMinHeight: 240,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Focus', hex: '#4F46E5' },
    { name: 'Success Border', hex: '#16A34A' },
    { name: 'Success Text', hex: '#15803D' },
    { name: 'Error', hex: '#DC2626' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Placeholder', hex: '#71717A' },
      { name: 'Muted Text', hex: '#A1A1AA' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Focus', hex: '#4F46E5' },
      { name: 'Success Border', hex: '#16A34A' },
      { name: 'Success Icon', hex: '#15803D' },
      { name: 'Success Message', hex: '#4ADE80' },
      { name: 'Error Border & Icon', hex: '#DC2626' },
      { name: 'Error Message', hex: '#F87171' }
    ]
  }
}