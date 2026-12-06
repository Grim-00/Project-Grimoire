import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const HEART_ICON = `
<svg
  width="22"
  height="22"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  aria-hidden="true"
>
  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7
    l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21
    l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>
</svg>
`

export const ICON_BUTTON_HTML = `
<button
  type="button"
  class="icon-button"
  aria-label="Favorite"
  aria-pressed="false"
>
  ${HEART_ICON}
</button>
`

export const ICON_BUTTON_CSS = `
.icon-button {
  display: inline-grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #ffffff;
  color: #71717a;

  border: 1px solid #d4d4d8;
  border-radius: 8px;
  cursor: pointer;

  transition: color 150ms ease,
              background 150ms ease,
              transform 150ms ease;
}

.icon-button:hover {
  color: #db2777;
  background: #fdf2f8;
}

.icon-button[aria-pressed="true"] {
  background: #fce7f3;
  color: #db2777;
  border-color: #f9a8d4;
}

.icon-button[aria-pressed="true"] svg {
  fill: currentColor;
}

.icon-button:active {
  transform: scale(0.9);
}

.icon-button:focus-visible {
  outline: 2px solid #db2777;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .icon-button {
    transition: none;
  }

  .icon-button:active {
    transform: none;
  }
}
`

export const ICON_BUTTON_JS = `
document.querySelectorAll('.icon-button').forEach(button => {
  button.addEventListener('click', () => {
    const pressed = button.getAttribute('aria-pressed') === 'true';

    button.setAttribute('aria-pressed', String(!pressed));
  });
});
`

@Component({
  selector: 'app-icon-button-preview',
  template: `
    <button
      type="button"
      class="icon-button"
      aria-label="Favorite"
      [attr.aria-pressed]="selected()"
      (click)="toggle()"
    >
      ${HEART_ICON}
    </button>
  `,
  styles: [ICON_BUTTON_CSS],
})
export class IconButtonPreview {
  protected readonly selected = signal(false)

  protected toggle(): void {
    this.selected.update(value => !value)
  }
}

export const ICON_BUTTON_PRESET: ComponentPreset = {
  id: 'icon-button',
  name: 'Icon Button',
  description: 'A compact icon button with a selectable favorite state.',
  subcategoryIds: ['functional'],
  html: ICON_BUTTON_HTML,
  css: ICON_BUTTON_CSS,
  javascript: ICON_BUTTON_JS,
  previewComponent: IconButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Icon', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Hover Icon & Focus', hex: '#DB2777' },
    { name: 'Hover Background', hex: '#FDF2F8' },
    { name: 'Selected Background', hex: '#FCE7F3' },
    { name: 'Selected Border', hex: '#F9A8D4' }
  ]
}