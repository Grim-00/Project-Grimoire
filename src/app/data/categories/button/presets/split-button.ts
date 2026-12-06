import { Component, ElementRef, inject, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const SPLIT_BUTTON_HTML = `
<div class="split-button">
  <button type="button" class="split-main">
    Save
  </button>

  <button
    type="button"
    class="split-trigger"
    aria-label="More actions"
    aria-expanded="false"
  >
    <span aria-hidden="true">⌄</span>
  </button>

  <div class="split-options" hidden>
    <button type="button" data-action="save-as">Save as</button>
    <button type="button" data-action="export">Export</button>
  </div>
</div>
`

export const SPLIT_BUTTON_CSS = `
.split-button {
  position: relative;
  display: inline-flex;
}

.split-main,
.split-trigger {
  padding: 12px 20px;

  background: #18181b;
  color: #ffffff;

  border: none;
  cursor: pointer;
}

.split-main {
  border-radius: 6px 0 0 6px;
}

.split-trigger {
  padding: 12px 14px;

  border-left: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0 6px 6px 0;
}

.split-main:hover,
.split-trigger:hover {
  background: #3f3f46;
}

.split-options {
  position: absolute;

  top: calc(100% + 6px);
  right: 0;

  display: flex;
  flex-direction: column;

  min-width: 140px;
  padding: 4px;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);

  z-index: 10;
}

.split-options[hidden] {
  display: none;
}

.split-options button {
  padding: 10px 12px;

  background: transparent;
  color: #18181b;
  text-align: left;

  border: none;
  border-radius: 4px;

  cursor: pointer;
}

.split-options button:hover {
  background: #f4f4f5;
}

.split-button button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 2px;
}
`

export const SPLIT_BUTTON_JS = `
document.querySelectorAll('.split-button').forEach(root => {
  const trigger = root.querySelector('.split-trigger');
  const main = root.querySelector('.split-main');
  const options = root.querySelector('.split-options');

  function setOpen(open) {
    options.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  function executeAction(action) {
    setOpen(false);

    // Replace with your application logic.
    console.log('Selected action:', action);
  }

  main.addEventListener('click', () => executeAction('save'));

  trigger.addEventListener('click', () => {
    setOpen(options.hidden);
  });

  options.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
      executeAction(button.dataset.action);
      trigger.focus();
    });
  });

  document.addEventListener('click', event => {
    if (!root.contains(event.target)) {
      setOpen(false);
    }
  });

  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !options.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });
});
`

type SplitAction = 'save' | 'save-as' | 'export'

@Component({
    selector: 'app-split-button-preview',
    template: `
    <div class="split-button">
      <button
        type="button"
        class="split-main"
        (click)="executeAction('save')"
      >
        Save
      </button>

      <button
        #trigger
        type="button"
        class="split-trigger"
        aria-label="More actions"
        [attr.aria-expanded]="open()"
        (click)="toggleOptions()"
      >
        <span aria-hidden="true">⌄</span>
      </button>

      @if (open()) {
        <div class="split-options">
          <button
            type="button"
            (click)="executeAction('save-as'); trigger.focus()"
          >
            Save as
          </button>

          <button
            type="button"
            (click)="executeAction('export'); trigger.focus()"
          >
            Export
          </button>
        </div>
      }
    </div>
  `,
    styles: [SPLIT_BUTTON_CSS],
    host: {
        '(document:click)': 'onDocumentClick($event)',
        '(keydown.escape)': 'closeOnEscape()'
    }
})
export class SplitButtonPreview {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef)

  protected readonly open = signal(false)

  protected toggleOptions(): void {
    this.open.update(value => !value)
  }

  protected executeAction(action: SplitAction): void {
    this.open.set(false)

    console.log('Selected action:', action)
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.element.nativeElement.contains(event.target as Node)) {
      this.open.set(false)
    }
  }

  protected closeOnEscape(): void {
    if (!this.open()) return

    this.open.set(false)

    this.element.nativeElement
      .querySelector<HTMLButtonElement>('.split-trigger')
      ?.focus()
  }
}
export const SPLIT_BUTTON_PRESET: ComponentPreset = {
    id: 'split-button',
    name: 'Split Button',
    description: 'A primary action with additional dropdown options.',
    subcategoryIds: ['functional'],
    html: SPLIT_BUTTON_HTML,
    css: SPLIT_BUTTON_CSS,
    javascript: SPLIT_BUTTON_JS,
    previewComponent: SplitButtonPreview,
    previewMinHeight: 280,
    previewColors: [
        { name: 'Button Background', hex: '#18181B' },
        { name: 'Button Text', hex: '#FFFFFF' },
        { name: 'Hover', hex: '#3F3F46' },
        { name: 'Divider', hex: '#FFFFFF33' },
        { name: 'Menu Background', hex: '#FFFFFF' },
        { name: 'Menu Border', hex: '#E4E4E7' },
        { name: 'Menu Text', hex: '#18181B' },
        { name: 'Menu Hover', hex: '#F4F4F5' },
        { name: 'Focus', hex: '#71717A' }
    ]
}