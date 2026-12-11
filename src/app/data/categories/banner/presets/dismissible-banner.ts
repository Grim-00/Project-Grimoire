import {
  Component,
  Injector,
  afterNextRender,
  inject,
  signal
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const DISMISSIBLE_BANNER_CONTENT = `
<span class="dismissible-banner-icon">
  <svg
    width="22" height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21
      l-2.5-6.5L3 12l6.5-2.5Z" />

    <path d="M19 3v4M17 5h4" />
  </svg>
</span>

<div class="dismissible-banner-content">
  <p class="dismissible-banner-title">
    Make the most of your workspace.
  </p>

  <p class="dismissible-banner-description">
    Explore our new customization options.
  </p>
</div>
`

const DISMISSIBLE_BANNER_CLOSE_ICON = `
<svg
  width="18" height="18"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  aria-hidden="true"
>
  <path d="m6 6 12 12M18 6 6 18" />
</svg>
`

const DISMISSIBLE_BANNER_RESTORE_ICON = `
<svg
  width="16" height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  <path d="M1 4v6h6" />
</svg>
`

export const DISMISSIBLE_BANNER_HTML = `
<div class="dismissible-banner-container">
  <section class="dismissible-banner">
    ${DISMISSIBLE_BANNER_CONTENT}

    <button
      type="button"
      class="dismissible-banner-close"
      aria-label="Dismiss banner"
    >
      ${DISMISSIBLE_BANNER_CLOSE_ICON}
    </button>
  </section>

  <div class="dismissible-banner-result" hidden>
    <p>Banner dismissed</p>

    <button
      type="button"
      class="dismissible-banner-restore"
    >
      ${DISMISSIBLE_BANNER_RESTORE_ICON}
      Restore banner
    </button>
  </div>
</div>
`

export const DISMISSIBLE_BANNER_CSS = `
.dismissible-banner-container {
  width: 100%;

  container-name: dismissible-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.dismissible-banner-container [hidden] {
  display: none !important;
}

.dismissible-banner {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;

  width: 100%;
  padding: 18px 20px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

/* Icon */

.dismissible-banner-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #eef2ff;
  color: #4f46e5;

  border-radius: 8px;
}

/* Content */

.dismissible-banner-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
}

.dismissible-banner-title {
  margin: 0;

  font-size: 0.9375rem;
  font-weight: 650;
  line-height: 1.4;

  overflow-wrap: anywhere;
}

.dismissible-banner-description {
  margin: 0;

  color: #71717a;

  font-size: 0.8125rem;
  line-height: 1.5;

  overflow-wrap: anywhere;
}

/* Close button */

.dismissible-banner-close {
  display: grid;
  place-items: center;

  width: 34px;
  height: 34px;
  padding: 0;

  background: transparent;
  color: #71717a;

  border: none;
  border-radius: 6px;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.dismissible-banner-close:hover {
  background: #f4f4f5;
  color: #18181b;
}

.dismissible-banner-close:active {
  background: #e4e4e7;
}

/* Dismissed state */

.dismissible-banner-result {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  width: 100%;
  min-height: 100px;
  padding: 20px;

  background: #fafafa;

  border: 1px dashed #d4d4d8;
  border-radius: 8px;
}

.dismissible-banner-result p {
  margin: 0;

  color: #71717a;

  font-size: 0.8125rem;
}

.dismissible-banner-restore {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 9px 14px;

  background: #ffffff;
  color: #52525b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.dismissible-banner-restore:hover {
  background: #f4f4f5;
  color: #18181b;
}

.dismissible-banner-container button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

/* Responsive layout */

@container dismissible-banner (max-width: 480px) {
  .dismissible-banner {
    align-items: start;

    gap: 12px;
    padding: 16px;
  }

  .dismissible-banner-icon {
    width: 38px;
    height: 38px;
  }

  .dismissible-banner-close {
    width: 30px;
    height: 30px;
  }
}

@container dismissible-banner (max-width: 320px) {
  .dismissible-banner {
    grid-template-columns: minmax(0, 1fr) auto;

    gap: 12px;
    padding: 12px;
  }

  .dismissible-banner-icon {
    grid-column: 1;
    grid-row: 1;
  }

  .dismissible-banner-close {
    grid-column: 2;
    grid-row: 1;
  }

  .dismissible-banner-content {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dismissible-banner-close,
  .dismissible-banner-restore {
    transition: none;
  }
}
`

export const DISMISSIBLE_BANNER_JS = `
document.querySelectorAll(
  '.dismissible-banner-container'
).forEach(root => {
  const banner = root.querySelector('.dismissible-banner');
  const close = root.querySelector('.dismissible-banner-close');
  const result = root.querySelector('.dismissible-banner-result');
  const restore = root.querySelector('.dismissible-banner-restore');

  if (!banner || !close || !result || !restore) return;

  function setDismissed(dismissed) {
    banner.hidden = dismissed;
    result.hidden = !dismissed;

    if (dismissed) {
      restore.focus();
    } else {
      close.focus();
    }

    root.dispatchEvent(
      new CustomEvent(
        dismissed ? 'bannerdismiss' : 'bannerrestore',
        {
          bubbles: true,
          detail: { dismissed }
        }
      )
    );
  }

  close.addEventListener('click', () => {
    setDismissed(true);
  });

  restore.addEventListener('click', () => {
    setDismissed(false);
  });
});
`

/* Angular preview */

const DISMISSIBLE_BANNER_PREVIEW_HTML = `
<div class="dismissible-banner-container">
  <section
    class="dismissible-banner"
    [hidden]="dismissed()"
  >
    ${DISMISSIBLE_BANNER_CONTENT}

    <button
      #closeButton
      type="button"
      class="dismissible-banner-close"
      aria-label="Dismiss banner"
      (click)="dismissBanner(restoreButton)"
    >
      ${DISMISSIBLE_BANNER_CLOSE_ICON}
    </button>
  </section>

  <div
    class="dismissible-banner-result"
    [hidden]="!dismissed()"
  >
    <p>Banner dismissed</p>

    <button
      #restoreButton
      type="button"
      class="dismissible-banner-restore"
      (click)="restoreBanner(closeButton)"
    >
      ${DISMISSIBLE_BANNER_RESTORE_ICON}
      Restore banner
    </button>
  </div>
</div>
`

@Component({
  selector: 'app-dismissible-banner-preview',
  standalone: true,
  template: DISMISSIBLE_BANNER_PREVIEW_HTML,
  styles: [
    DISMISSIBLE_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class DismissibleBannerPreview {
  private readonly injector = inject(Injector)

  protected readonly dismissed = signal(false)

  protected dismissBanner(
    restoreButton: HTMLButtonElement
  ): void {
    this.dismissed.set(true)

    this.focusAfterRender(restoreButton)
  }

  protected restoreBanner(
    closeButton: HTMLButtonElement
  ): void {
    this.dismissed.set(false)

    this.focusAfterRender(closeButton)
  }

  private focusAfterRender(element: HTMLElement): void {
    afterNextRender(
      () => element.focus(),
      { injector: this.injector }
    )
  }
}

export const DISMISSIBLE_BANNER_PRESET: ComponentPreset = {
  id: 'dismissible-banner',
  name: 'Dismissible Banner',
  description: 'A dismissible notification banner with restore functionality, keyboard accessibility and custom lifecycle events.',
  subcategoryIds: ['functional'],

  html: DISMISSIBLE_BANNER_HTML,
  css: DISMISSIBLE_BANNER_CSS,
  javascript: DISMISSIBLE_BANNER_JS,
  previewComponent: DismissibleBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 200,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Title', hex: '#18181B' },
    { name: 'Description & Close Icon', hex: '#71717A' },
    { name: 'Border & Active', hex: '#E4E4E7' },
    { name: 'Icon Background', hex: '#EEF2FF' },
    { name: 'Icon Accent', hex: '#4F46E5' },
    { name: 'Hover Surface', hex: '#F4F4F5' },
    { name: 'Dismissed Background', hex: '#FAFAFA' },
    { name: 'Restore Border', hex: '#D4D4D8' },
    { name: 'Restore Text', hex: '#52525B' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}