import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const CONFIRM_BUTTON_HTML = `
<button
  type="button"
  class="confirm-button"
  data-state="idle"
>
  Delete
</button>
`

export const CONFIRM_BUTTON_CSS = `
.confirm-button {
  min-width: 140px;
  padding: 12px 24px;

  background: #dc2626;
  color: #ffffff;

  border: none;
  border-radius: 6px;
  cursor: pointer;

  transition: background 150ms ease;
}

.confirm-button:hover:not(:disabled) {
  background: #b91c1c;
}

.confirm-button[data-state="confirm"] {
  background: #991b1b;
}

.confirm-button[data-state="success"] {
  background: #166534;
}

.confirm-button:disabled {
  cursor: default;
}

.confirm-button:focus-visible {
  outline: 2px solid #dc2626;
  outline-offset: 3px;
}
`

export const CONFIRM_BUTTON_JS = `
document.querySelectorAll('.confirm-button').forEach(button => {
  let timer;

  function reset() {
    button.dataset.state = 'idle';
    button.textContent = 'Delete';
    button.disabled = false;
  }

  button.addEventListener('click', () => {
    clearTimeout(timer);

    if (button.dataset.state === 'idle') {
      button.dataset.state = 'confirm';
      button.textContent = 'Confirm delete';

      timer = setTimeout(reset, 3000);

      return;
    }

    if (button.dataset.state === 'confirm') {
      // Replace with your delete operation.
      console.log('Action confirmed');

      button.dataset.state = 'success';
      button.textContent = 'Confirmed!';
      button.disabled = true;

      timer = setTimeout(reset, 1500);
    }
  });
});
`

type ConfirmState = 'idle' | 'confirm' | 'success'

@Component({
  selector: 'app-confirm-button-preview',
  template: `
    <button
      type="button"
      class="confirm-button"
      [attr.data-state]="state()"
      [disabled]="state() === 'success'"
      (click)="confirm()"
    >
      @switch (state()) {
        @case ('idle') { Delete }
        @case ('confirm') { Confirm delete }
        @case ('success') { Confirmed! }
      }
    </button>
  `,
  styles: [CONFIRM_BUTTON_CSS],
})
export class ConfirmButtonPreview {
  protected readonly state = signal<ConfirmState>('idle')

  private timer?: ReturnType<typeof setTimeout>

  protected confirm(): void {
    clearTimeout(this.timer)

    switch (this.state()) {
      case 'idle':
        this.state.set('confirm')

        this.timer = setTimeout(() => {
          this.state.set('idle')
        }, 3000)

        break

      case 'confirm':
        this.state.set('success')

        console.log('Action confirmed')

        this.timer = setTimeout(() => {
          this.state.set('idle')
        }, 1500)

        break
    }
  }
}

export const CONFIRM_BUTTON_PRESET: ComponentPreset = {
  id: 'confirm-button',
  name: 'Confirm Button',
  description: 'A two-step confirmation button for destructive actions.',
  subcategoryIds: ['functional'],
  html: CONFIRM_BUTTON_HTML,
  css: CONFIRM_BUTTON_CSS,
  javascript: CONFIRM_BUTTON_JS,
  previewComponent: ConfirmButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#DC2626' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Hover', hex: '#B91C1C' },
    { name: 'Confirm', hex: '#991B1B' },
    { name: 'Success', hex: '#166534' },
    { name: 'Focus', hex: '#DC2626' }
  ]
}