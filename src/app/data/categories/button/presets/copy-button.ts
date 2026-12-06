import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const COPY_ICON = `
<svg width="16" height="16" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="1.7"
     aria-hidden="true">
  <rect x="8" y="8" width="12" height="12" rx="2"/>
  <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>
</svg>
`

export const COPY_BUTTON_HTML = `
<button
  type="button"
  class="copy-button"
  data-copy="Hello from Project Grimoire!"
>
  ${COPY_ICON}
  <span class="copy-label" aria-live="polite">Copy text</span>
</button>
`

export const COPY_BUTTON_CSS = `
.copy-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  min-width: 130px;
  padding: 12px 20px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 6px;
  cursor: pointer;

  transition: background 150ms ease;
}

.copy-button:hover {
  background: #3f3f46;
}

.copy-button[data-state="copied"] {
  background: #166534;
}

.copy-button[data-state="error"] {
  background: #b91c1c;
}

.copy-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

export const COPY_BUTTON_JS = `
document.querySelectorAll('.copy-button').forEach(button => {
  const label = button.querySelector('.copy-label');
  let timer;

  button.addEventListener('click', async () => {
    clearTimeout(timer);

    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');

      button.dataset.state = 'copied';
      label.textContent = 'Copied!';
    } catch {
      button.dataset.state = 'error';
      label.textContent = 'Copy failed';
    }

    clearTimeout(timer);

    timer = setTimeout(() => {
      button.dataset.state = 'idle';
      label.textContent = 'Copy text';
    }, 1500);
  });
});
`

type CopyState = 'idle' | 'copied' | 'error'

@Component({
  selector: 'app-copy-button-preview',
  template: `
    <button
      type="button"
      class="copy-button"
      [attr.data-state]="state()"
      (click)="copy()"
    >
      ${COPY_ICON}
      <span class="copy-label" aria-live="polite">
        @switch (state()) {
          @case ('idle') { Copy text }
          @case ('copied') { Copied! }
          @case ('error') { Copy failed }
        }
      </span>
    </button>
  `,
  styles: [COPY_BUTTON_CSS],
})
export class CopyButtonPreview {
  protected readonly state = signal<CopyState>('idle')

  private timer?: ReturnType<typeof setTimeout>

  protected async copy(): Promise<void> {
    clearTimeout(this.timer)

    try {
      await navigator.clipboard.writeText('Hello from Project Grimoire!')
      this.state.set('copied')
    } catch {
      this.state.set('error')
    }

    clearTimeout(this.timer)

    this.timer = setTimeout(() => this.state.set('idle'), 1500)
  }
}

export const COPY_BUTTON_PRESET: ComponentPreset = {
  id: 'copy-button',
  name: 'Copy Button',
  description: 'A clipboard button with instant visual feedback.',
  subcategoryIds: ['functional'],
  html: COPY_BUTTON_HTML,
  css: COPY_BUTTON_CSS,
  javascript: COPY_BUTTON_JS,
  previewComponent: CopyButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Hover', hex: '#3F3F46' },
    { name: 'Copied', hex: '#166534' },
    { name: 'Error', hex: '#B91C1C' },
    { name: 'Focus', hex: '#71717A' }
  ]
}