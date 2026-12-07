import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const OTP_INPUT_FIELDS = `
<input
  type="text"
  class="otp-input"
  name="otp-1"
  inputmode="numeric"
  autocomplete="one-time-code"
  placeholder=" "
  aria-label="Digit 1"
/>

<input
  type="text"
  class="otp-input"
  name="otp-2"
  inputmode="numeric"
  autocomplete="off"
  placeholder=" "
  aria-label="Digit 2"
/>

<input
  type="text"
  class="otp-input"
  name="otp-3"
  inputmode="numeric"
  autocomplete="off"
  placeholder=" "
  aria-label="Digit 3"
/>

<input
  type="text"
  class="otp-input"
  name="otp-4"
  inputmode="numeric"
  autocomplete="off"
  placeholder=" "
  aria-label="Digit 4"
/>

<input
  type="text"
  class="otp-input"
  name="otp-5"
  inputmode="numeric"
  autocomplete="off"
  placeholder=" "
  aria-label="Digit 5"
/>

<input
  type="text"
  class="otp-input"
  name="otp-6"
  inputmode="numeric"
  autocomplete="off"
  placeholder=" "
  aria-label="Digit 6"
/>
`

export const OTP_INPUT_HTML = `
<fieldset class="otp-field">
  <legend class="otp-label">
    Verification code
  </legend>

  <div class="otp-inputs">
    ${OTP_INPUT_FIELDS}
  </div>

  <p class="otp-hint">
    Enter the 6-digit verification code.
  </p>
</fieldset>
`

export const OTP_INPUT_CSS = `
.otp-field {
  box-sizing: border-box;

  width: 100%;
  max-width: 320px;
  min-inline-size: 0;

  margin: 0;
  padding: 0;

  border: none;

  font-family: system-ui, sans-serif;
}

.otp-label {
  margin-bottom: 12px;
  padding: 0;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 600;
}

.otp-inputs {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}

.otp-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  height: 48px;
  padding: 0;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 7px;

  font-family: inherit;
  font-size: 1.25rem;
  font-weight: 600;

  text-align: center;
  font-variant-numeric: tabular-nums;

  transition:
    background 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.otp-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.otp-input:not(:placeholder-shown) {
  background: #eef2ff;
  border-color: #a5b4fc;
}

.otp-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.otp-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.otp-hint {
  margin: 12px 0 0;

  color: #71717a;

  font-size: 0.75rem;
  line-height: 1.5;
}

@media (prefers-reduced-motion: reduce) {
  .otp-input {
    transition: none;
  }
}
`

export const OTP_INPUT_JS = `
document.querySelectorAll('.otp-inputs').forEach(group => {
  const inputs = Array.from(
    group.querySelectorAll('.otp-input')
  );

  function focusInput(index) {
    inputs[index].focus();
    inputs[index].select();
  }

  function emitCode() {
    const code = inputs.map(input => input.value).join('');

    group.dispatchEvent(new CustomEvent('otpchange', {
      bubbles: true,
      detail: {
        code,
        complete: inputs.every(input => /^[0-9]$/.test(input.value))
      }
    }));
  }

  function fillInputs(startIndex, value) {
    const digits = value
      .replace(/[^0-9]/g, '')
      .slice(0, inputs.length - startIndex);

    if (!digits.length) {
      inputs[startIndex].value = '';
      emitCode();
      return;
    }

    Array.from(digits).forEach((digit, offset) => {
      inputs[startIndex + offset].value = digit;
    });

    const nextIndex = Math.min(
      startIndex + digits.length,
      inputs.length - 1
    );

    focusInput(nextIndex);
    emitCode();
  }

  inputs.forEach((input, index) => {
    input.addEventListener('focus', () => {
      input.select();
    });

    input.addEventListener('input', () => {
      fillInputs(index, input.value);
    });

    input.addEventListener('keydown', event => {
      if (
        event.key === 'Backspace' &&
        !input.value &&
        index > 0
      ) {
        event.preventDefault();

        inputs[index - 1].value = '';
        focusInput(index - 1);
        emitCode();
      }

      if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault();
        focusInput(index - 1);
      }

      if (
        event.key === 'ArrowRight' &&
        index < inputs.length - 1
      ) {
        event.preventDefault();
        focusInput(index + 1);
      }
    });

    input.addEventListener('paste', event => {
      event.preventDefault();

      const value = event.clipboardData?.getData('text') ?? '';

      if (/[0-9]/.test(value)) {
        fillInputs(index, value);
      }
    });
  });
});
`

const OTP_INPUT_PREVIEW_HTML = `
<fieldset class="otp-field">
  <legend class="otp-label">
    Verification code
  </legend>

  <div
    #group
    class="otp-inputs"
    (input)="onInput($event, group)"
    (keydown)="onKeyDown($event, group)"
    (paste)="onPaste($event, group)"
    (focusin)="onFocus($event)"
  >
    ${OTP_INPUT_FIELDS}
  </div>

  <p class="otp-hint">
    Enter the 6-digit verification code.
  </p>
</fieldset>
`

const OTP_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 320px);
}

:host-context([data-preview-environment="dark"]){
  .otp-label {
    color: #ffffff;
  }
}

:host-context([data-preview-environment="dark"]){
  .otp-hint {
    color: #a1a1aa;
  }
}
`

@Component({
  selector: 'app-otp-input-preview',
  standalone: true,
  template: OTP_INPUT_PREVIEW_HTML,
  styles: [
    OTP_INPUT_CSS,
    OTP_INPUT_PREVIEW_CSS
  ],
})
export class OtpInputPreview {

  private getInputs(group: HTMLElement): HTMLInputElement[] {
    return Array.from(
      group.querySelectorAll<HTMLInputElement>('.otp-input')
    )
  }

  private focusInput(
    inputs: HTMLInputElement[],
    index: number
  ): void {
    inputs[index]?.focus()
    inputs[index]?.select()
  }

  private emitCode(
    group: HTMLElement,
    inputs: HTMLInputElement[]
  ): void {
    const code = inputs.map(input => input.value).join('')

    group.dispatchEvent(new CustomEvent('otpchange', {
      bubbles: true,
      detail: {
        code,
        complete: inputs.every(input => /^[0-9]$/.test(input.value))
      }
    }))
  }

  private fillInputs(
    group: HTMLElement,
    inputs: HTMLInputElement[],
    startIndex: number,
    value: string
  ): void {
    const digits = value
      .replace(/[^0-9]/g, '')
      .slice(0, inputs.length - startIndex)

    if (!digits.length) {
      inputs[startIndex].value = ''
      this.emitCode(group, inputs)
      return
    }

    Array.from(digits).forEach((digit, offset) => {
      inputs[startIndex + offset].value = digit
    })

    const nextIndex = Math.min(
      startIndex + digits.length,
      inputs.length - 1
    )

    this.focusInput(inputs, nextIndex)
    this.emitCode(group, inputs)
  }

  protected onFocus(event: FocusEvent): void {
    if (event.target instanceof HTMLInputElement) {
      event.target.select()
    }
  }

  protected onInput(
    event: Event,
    group: HTMLElement
  ): void {
    const input = event.target

    if (!(input instanceof HTMLInputElement)) return

    const inputs = this.getInputs(group)
    const index = inputs.indexOf(input)

    if (index === -1) return

    this.fillInputs(group, inputs, index, input.value)
  }

  protected onKeyDown(
    event: KeyboardEvent,
    group: HTMLElement
  ): void {
    const input = event.target

    if (!(input instanceof HTMLInputElement)) return

    const inputs = this.getInputs(group)
    const index = inputs.indexOf(input)

    if (index === -1) return

    if (
      event.key === 'Backspace' &&
      !input.value &&
      index > 0
    ) {
      event.preventDefault()

      inputs[index - 1].value = ''
      this.focusInput(inputs, index - 1)
      this.emitCode(group, inputs)
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      this.focusInput(inputs, index - 1)
    }

    if (
      event.key === 'ArrowRight' &&
      index < inputs.length - 1
    ) {
      event.preventDefault()
      this.focusInput(inputs, index + 1)
    }
  }

  protected onPaste(
    event: ClipboardEvent,
    group: HTMLElement
  ): void {
    const input = event.target

    if (!(input instanceof HTMLInputElement)) return

    const inputs = this.getInputs(group)
    const index = inputs.indexOf(input)

    if (index === -1) return

    event.preventDefault()

    const value = event.clipboardData?.getData('text') ?? ''

    if (/[0-9]/.test(value)) {
      this.fillInputs(group, inputs, index, value)
    }
  }
}

export const OTP_INPUT_PRESET: ComponentPreset = {
  id: 'otp-input',
  name: 'OTP Input',
  description: 'A six-digit verification input with automatic focus navigation and paste support.',
  subcategoryIds: ['functional'],

  html: OTP_INPUT_HTML,
  css: OTP_INPUT_CSS,
  javascript: OTP_INPUT_JS,
  previewComponent: OtpInputPreview,

  previewMinHeight: 240,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Filled Background', hex: '#EEF2FF' },
    { name: 'Filled Border', hex: '#A5B4FC' },
    { name: 'Focus', hex: '#4F46E5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Muted Text', hex: '#A1A1AA' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Filled Background', hex: '#EEF2FF' },
      { name: 'Filled Border', hex: '#A5B4FC' },
      { name: 'Focus', hex: '#4F46E5' }
    ]
  }
}