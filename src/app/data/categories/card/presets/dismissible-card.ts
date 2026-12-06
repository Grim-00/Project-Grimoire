import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const DISMISSIBLE_CARD_CONTENT = `
  <div class="dismissible-card-icon">
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  </div>

  <div class="dismissible-card-content">
    <h3>You're all set!</h3>

    <p>
      Your changes have been successfully saved.
    </p>
  </div>
`

const DISMISSIBLE_CARD_CLOSE_ICON = `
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
  <path d="m18 6-12 12" />
  <path d="m6 6 12 12" />
</svg>
`

const DISMISSIBLE_CARD_RESTORE_ICON = `
<svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M3 12a9 9 0 1 1 9 9" />
  <path d="M3 3v9h9" />
</svg>
`

export const DISMISSIBLE_CARD_HTML = `
<div class="dismissible-card-wrapper">
  <article class="dismissible-card">

    ${DISMISSIBLE_CARD_CONTENT}

    <button
      type="button"
      class="dismissible-card-close"
      aria-label="Dismiss card"
      title="Dismiss card"
    >
      ${DISMISSIBLE_CARD_CLOSE_ICON}
    </button>
  </article>

  <button
    type="button"
    class="dismissible-card-restore"
    hidden
  >
    ${DISMISSIBLE_CARD_RESTORE_ICON}
    Restore card
  </button>
</div>
`

export const DISMISSIBLE_CARD_CSS = `
.dismissible-card-wrapper {
  display: grid;
  place-items: center;

  width: 100%;
  max-width: 340px;

  font-family: system-ui, sans-serif;
}

.dismissible-card {
  box-sizing: border-box;

  display: flex;
  align-items: flex-start;
  gap: 12px;

  width: 100%;
  padding: 18px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.dismissible-card-icon {
  display: grid;
  place-items: center;

  width: 38px;
  height: 38px;

  background: #dcfce7;
  color: #15803d;

  border-radius: 50%;

  flex-shrink: 0;
}

.dismissible-card-content {
  flex: 1;
  min-width: 0;
}

.dismissible-card-content h3 {
  margin: 0 0 6px;

  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.4;
}

.dismissible-card-content p {
  margin: 0;

  color: #71717a;

  font-size: 0.8rem;
  line-height: 1.6;
}

.dismissible-card-close {
  display: grid;
  place-items: center;

  width: 28px;
  height: 28px;
  padding: 0;

  background: transparent;
  color: #71717a;

  border: none;
  border-radius: 5px;

  flex-shrink: 0;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.dismissible-card-close:hover {
  background: #f4f4f5;
  color: #18181b;
}

.dismissible-card-close:active {
  background: #e4e4e7;
}

.dismissible-card-restore {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 10px 16px;

  background: #ffffff;
  color: #52525b;

  border: 1px solid #e4e4e7;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 500;

  cursor: pointer;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.dismissible-card-restore:hover {
  background: #f4f4f5;
  border-color: #a1a1aa;
}

.dismissible-card-close:focus-visible,
.dismissible-card-restore:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}

.dismissible-card[hidden],
.dismissible-card-restore[hidden] {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .dismissible-card-close,
  .dismissible-card-restore {
    transition: none;
  }
}
`

export const DISMISSIBLE_CARD_JS = `
document
  .querySelectorAll('.dismissible-card-wrapper')
  .forEach(wrapper => {
    const card = wrapper.querySelector('.dismissible-card');
    const close = wrapper.querySelector('.dismissible-card-close');
    const restore = wrapper.querySelector('.dismissible-card-restore');

    if (!card || !close || !restore) return;

    close.addEventListener('click', () => {
      card.hidden = true;
      restore.hidden = false;

      restore.focus();
    });

    restore.addEventListener('click', () => {
      card.hidden = false;
      restore.hidden = true;

      close.focus();
    });
  });
`

const DISMISSIBLE_CARD_PREVIEW_HTML = `
<div class="dismissible-card-wrapper">
  <article #card class="dismissible-card">

    ${DISMISSIBLE_CARD_CONTENT}

    <button
      #close
      type="button"
      class="dismissible-card-close"
      aria-label="Dismiss card"
      title="Dismiss card"
      (click)="dismissCard(card, restore)"
    >
      ${DISMISSIBLE_CARD_CLOSE_ICON}
    </button>
  </article>

  <button
    #restore
    type="button"
    class="dismissible-card-restore"
    hidden
    (click)="restoreCard(card, restore, close)"
  >
    ${DISMISSIBLE_CARD_RESTORE_ICON}
    Restore card
  </button>
</div>
`

@Component({
  selector: 'app-dismissible-card-preview',
  standalone: true,
  template: DISMISSIBLE_CARD_PREVIEW_HTML,
  styles: [
    DISMISSIBLE_CARD_CSS,
    ':host { display: block; width: min(100%, 340px); }'
  ],
})
export class DismissibleCardPreview {

  protected dismissCard(
    card: HTMLElement,
    restore: HTMLButtonElement
  ): void {
    card.hidden = true
    restore.hidden = false

    restore.focus()
  }

  protected restoreCard(
    card: HTMLElement,
    restore: HTMLButtonElement,
    close: HTMLButtonElement
  ): void {
    card.hidden = false
    restore.hidden = true

    close.focus()
  }
}

export const DISMISSIBLE_CARD_PRESET: ComponentPreset = {
  id: 'dismissible-card',
  name: 'Dismissible Card',
  description: 'A notification card that can be dismissed and restored.',
  subcategoryIds: ['functional'],

  html: DISMISSIBLE_CARD_HTML,
  css: DISMISSIBLE_CARD_CSS,
  javascript: DISMISSIBLE_CARD_JS,
  previewComponent: DismissibleCardPreview,

  previewMinHeight: 260,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Success Background', hex: '#DCFCE7' },
    { name: 'Success Accent', hex: '#15803D' }
  ]
}