import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const WARNING_BANNER_CONTENT = `
<section class="warning-banner">
  <span class="warning-banner-icon">
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M10.3 4.5 2.5 18a2 2 0 0 0 1.7 3h15.6
        a2 2 0 0 0 1.7-3L13.7 4.5
        a2 2 0 0 0-3.4 0Z" />

      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  </span>

  <div class="warning-banner-content">
    <p class="warning-banner-title">
      Scheduled maintenance
    </p>

    <p class="warning-banner-description">
      Some services may be temporarily unavailable.
    </p>
  </div>

  <a class="warning-banner-link" href="/status">
    View details

    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M7 5h12v12" />
    </svg>
  </a>
</section>
`

export const WARNING_BANNER_HTML = `
<div class="warning-banner-container">
  ${WARNING_BANNER_CONTENT}
</div>
`

export const WARNING_BANNER_CSS = `
.warning-banner-container {
  width: 100%;

  container-name: warning-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.warning-banner {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;

  width: 100%;
  padding: 18px 20px;

  background: #fffbeb;
  color: #92400e;

  border: 1px solid #fde68a;
  border-radius: 8px;
}

.warning-banner-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #fef3c7;
  color: #b45309;

  border-radius: 8px;
}

.warning-banner-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
}

.warning-banner-title {
  margin: 0;

  font-size: 0.9375rem;
  font-weight: 650;
  line-height: 1.4;

  overflow-wrap: anywhere;
}

.warning-banner-description {
  margin: 0;

  color: #92400e;

  font-size: 0.8125rem;
  line-height: 1.5;

  overflow-wrap: anywhere;
}

.warning-banner-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 8px 0;

  color: #92400e;

  font-size: 0.8125rem;
  font-weight: 650;

  text-decoration: underline;
  text-underline-offset: 4px;
  white-space: nowrap;

  transition: color 150ms ease;
}

.warning-banner-link svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.warning-banner-link:hover {
  color: #78350f;
}

.warning-banner-link:hover svg {
  transform: translate(2px, -2px);
}

.warning-banner-link:focus-visible {
  outline: 2px solid #b45309;
  outline-offset: 4px;
  border-radius: 2px;
}

/* Responsive layout */

@container warning-banner (max-width: 520px) {
  .warning-banner {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;

    gap: 12px;
    padding: 16px;
  }

  .warning-banner-link {
    grid-column: 2;
    justify-self: start;

    padding: 4px 0;
  }
}

@container warning-banner (max-width: 320px) {
  .warning-banner {
    gap: 10px;
    padding: 12px;
  }

  .warning-banner-icon {
    width: 36px;
    height: 36px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .warning-banner-link,
  .warning-banner-link svg {
    transition: none;
  }

  .warning-banner-link:hover svg {
    transform: none;
  }
}
`

const WARNING_BANNER_PREVIEW_HTML = `
<div
  class="warning-banner-container"
  (click)="$event.preventDefault()"
>
  ${WARNING_BANNER_CONTENT}
</div>
`

@Component({
  selector: 'app-warning-banner-preview',
  standalone: true,
  template: WARNING_BANNER_PREVIEW_HTML,
  styles: [
    WARNING_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class WarningBannerPreview {}

export const WARNING_BANNER_PRESET: ComponentPreset = {
  id: 'warning-banner',
  name: 'Warning Banner',
  description: 'A semantic warning banner for important notices, scheduled maintenance and service limitations.',
  subcategoryIds: ['essential'],

  html: WARNING_BANNER_HTML,
  css: WARNING_BANNER_CSS,
  previewComponent: WarningBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 180,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFBEB' },
    { name: 'Border', hex: '#FDE68A' },
    { name: 'Icon Background', hex: '#FEF3C7' },
    { name: 'Text & Link', hex: '#92400E' },
    { name: 'Icon & Focus', hex: '#B45309' },
    { name: 'Link Hover', hex: '#78350F' }
  ]
}