import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const ANNOUNCEMENT_BANNER_CONTENT = `
<section class="announcement-banner">
  <span class="announcement-banner-icon">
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
      <path d="m3 11 18-6v14L3 13v-2Z" />
      <path d="m7 14 2 6h4l-2-5" />
    </svg>
  </span>

  <div class="announcement-banner-content">
    <p class="announcement-banner-title">
      Introducing Grimoire 2.0
    </p>

    <p class="announcement-banner-description">
      Discover our latest features and improvements.
    </p>
  </div>

  <a class="announcement-banner-link" href="/changelog">
    What's new

    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </a>
</section>
`

export const ANNOUNCEMENT_BANNER_HTML = `
<div class="announcement-banner-container">
  ${ANNOUNCEMENT_BANNER_CONTENT}
</div>
`

export const ANNOUNCEMENT_BANNER_CSS = `
.announcement-banner-container {
  width: 100%;

  container-name: announcement-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.announcement-banner {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;

  width: 100%;
  padding: 18px 20px;

  background: #eef2ff;
  color: #312e81;

  border: 1px solid #c7d2fe;
  border-radius: 8px;
}

.announcement-banner-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #e0e7ff;
  color: #4338ca;

  border-radius: 8px;
}

.announcement-banner-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
}

.announcement-banner-title {
  margin: 0;

  font-size: 0.9375rem;
  font-weight: 650;
  line-height: 1.4;

  overflow-wrap: anywhere;
}

.announcement-banner-description {
  margin: 0;

  color: #4338ca;

  font-size: 0.8125rem;
  line-height: 1.5;

  overflow-wrap: anywhere;
}

.announcement-banner-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 8px 0;

  color: #4338ca;

  font-size: 0.8125rem;
  font-weight: 650;

  text-decoration: none;
  white-space: nowrap;

  transition: color 150ms ease;
}

.announcement-banner-link svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.announcement-banner-link:hover {
  color: #312e81;

  text-decoration: underline;
  text-underline-offset: 4px;
}

.announcement-banner-link:hover svg {
  transform: translateX(3px);
}

.announcement-banner-link:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: 4px;
  border-radius: 2px;
}

/* Responsive layout */

@container announcement-banner (max-width: 520px) {
  .announcement-banner {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;

    gap: 12px;
    padding: 16px;
  }

  .announcement-banner-link {
    grid-column: 2;
    justify-self: start;

    padding: 4px 0;
  }
}

@container announcement-banner (max-width: 320px) {
  .announcement-banner {
    gap: 10px;
    padding: 12px;
  }

  .announcement-banner-icon {
    width: 36px;
    height: 36px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .announcement-banner-link,
  .announcement-banner-link svg {
    transition: none;
  }

  .announcement-banner-link:hover svg {
    transform: none;
  }
}
`

const ANNOUNCEMENT_BANNER_PREVIEW_HTML = `
<div
  class="announcement-banner-container"
  (click)="$event.preventDefault()"
>
  ${ANNOUNCEMENT_BANNER_CONTENT}
</div>
`

@Component({
  selector: 'app-announcement-banner-preview',
  standalone: true,
  template: ANNOUNCEMENT_BANNER_PREVIEW_HTML,
  styles: [
    ANNOUNCEMENT_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class AnnouncementBannerPreview {}

export const ANNOUNCEMENT_BANNER_PRESET: ComponentPreset = {
  id: 'announcement-banner',
  name: 'Announcement Banner',
  description: 'An informational banner for announcements, product updates and new features.',
  subcategoryIds: ['essential'],

  html: ANNOUNCEMENT_BANNER_HTML,
  css: ANNOUNCEMENT_BANNER_CSS,
  previewComponent: AnnouncementBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 180,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#EEF2FF' },
    { name: 'Border', hex: '#C7D2FE' },
    { name: 'Icon Background', hex: '#E0E7FF' },
    { name: 'Title & Hover', hex: '#312E81' },
    { name: 'Description & Accent', hex: '#4338CA' },
    { name: 'Focus', hex: '#4F46E5' }
  ]
}