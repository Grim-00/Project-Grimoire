import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const LOADING_BUTTON_HTML = `
<button type="button" class="loading-button" aria-busy="false">
  <span class="spinner" aria-hidden="true" hidden></span>
  <span class="button-label" aria-live="polite">Submit</span>
</button>
`

export const LOADING_BUTTON_CSS = `
.loading-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  min-width: 140px;
  padding: 12px 24px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.loading-button:hover:not(:disabled) {
  background: #3f3f46;
}

.loading-button:disabled {
  opacity: 0.7;
  cursor: wait;
}

.loading-button .spinner {
  width: 14px;
  height: 14px;

  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;

  animation: loading-spin 700ms linear infinite;
}

.loading-button .spinner[hidden] {
  display: none;
}

.loading-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}

@keyframes loading-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-button .spinner {
    animation: none;
  }
}
`

export const LOADING_BUTTON_JS = `
document.querySelectorAll('.loading-button').forEach(button => {
  const label = button.querySelector('.button-label');
  const spinner = button.querySelector('.spinner');

  button.addEventListener('click', async () => {
    if (button.disabled) return;

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    label.textContent = 'Loading...';
    spinner.hidden = false;

    // Replace this delay with your asynchronous operation.
    await new Promise(resolve => setTimeout(resolve, 1500));

    spinner.hidden = true;
    button.setAttribute('aria-busy', 'false');
    label.textContent = 'Completed!';

    setTimeout(() => {
      button.disabled = false;
      label.textContent = 'Submit';
    }, 1200);
  });
});
`

type LoadingState = 'idle' | 'loading' | 'success'

@Component({
    selector: 'app-loading-button-preview',
    template: `
    <button
      type="button"
      class="loading-button"
      [disabled]="state() !== 'idle'"
      [attr.aria-busy]="state() === 'loading'"
      (click)="submit()"
    >
      @if (state() === 'loading') {
        <span class="spinner" aria-hidden="true"></span>
      }

      <span class="button-label" aria-live="polite">
        @switch (state()) {
          @case ('idle') { Submit }
          @case ('loading') { Loading... }
          @case ('success') { Completed! }
        }
      </span>
    </button>
  `,
    styles: [LOADING_BUTTON_CSS],
})
export class LoadingButtonPreview {
    protected readonly state = signal<LoadingState>('idle')

    protected async submit(): Promise<void> {
        if (this.state() !== 'idle') return

        this.state.set('loading')

        await new Promise(resolve => setTimeout(resolve, 1500))

        this.state.set('success')

        setTimeout(() => this.state.set('idle'), 1200)
    }
}

export const LOADING_BUTTON_PRESET: ComponentPreset = {
    id: 'loading-button',
    name: 'Loading Button',
    description: 'A button with loading and success states.',
    subcategoryIds: ['functional'],
    html: LOADING_BUTTON_HTML,
    css: LOADING_BUTTON_CSS,
    javascript: LOADING_BUTTON_JS,
    previewComponent: LoadingButtonPreview,
    previewColors: [
        { name: 'Background', hex: '#18181B' },
        { name: 'Text & Spinner', hex: '#FFFFFF' },
        { name: 'Hover', hex: '#3F3F46' },
        { name: 'Spinner Track', hex: '#FFFFFF4D' },
        { name: 'Focus', hex: '#71717A' }
    ]
}