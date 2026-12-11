import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

export const STATUS_BANNER_HTML = `
<div class="status-banner-container">
  <section class="status-banner">
    <span class="status-banner-icon">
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
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </svg>
    </span>

    <div class="status-banner-content">
      <p class="status-banner-title">
        All systems operational
      </p>

      <p class="status-banner-description">
        All services are running normally.
      </p>
    </div>

    <span class="status-banner-indicator">
      <span
        class="status-banner-dot"
        aria-hidden="true"
      ></span>

      Operational
    </span>
  </section>
</div>
`

export const STATUS_BANNER_CSS = `
.status-banner-container {
  width: 100%;

  container-name: status-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.status-banner {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;

  width: 100%;
  padding: 18px 20px;

  background: #f0fdf4;
  color: #166534;

  border: 1px solid #bbf7d0;
  border-radius: 8px;
}

.status-banner-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #dcfce7;
  color: #15803d;

  border-radius: 8px;
}

.status-banner-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
}

.status-banner-title {
  margin: 0;

  font-size: 0.9375rem;
  font-weight: 650;
  line-height: 1.4;

  overflow-wrap: anywhere;
}

.status-banner-description {
  margin: 0;

  color: #15803d;

  font-size: 0.8125rem;
  line-height: 1.5;

  overflow-wrap: anywhere;
}

.status-banner-indicator {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 6px 12px;

  background: #dcfce7;
  color: #166534;

  border: 1px solid #bbf7d0;
  border-radius: 999px;

  font-size: 0.6875rem;
  font-weight: 650;

  white-space: nowrap;
}

.status-banner-dot {
  flex-shrink: 0;

  width: 7px;
  height: 7px;

  background: #16a34a;

  border-radius: 50%;
}

/* Responsive layout */

@container status-banner (max-width: 520px) {
  .status-banner {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;

    gap: 12px;
    padding: 16px;
  }

  .status-banner-indicator {
    grid-column: 2;
    justify-self: start;
  }
}

@container status-banner (max-width: 320px) {
  .status-banner {
    gap: 10px;
    padding: 12px;
  }

  .status-banner-icon {
    width: 36px;
    height: 36px;
  }
}
`

@Component({
  selector: 'app-status-banner-preview',
  standalone: true,
  template: STATUS_BANNER_HTML,
  styles: [
    STATUS_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class StatusBannerPreview {}

export const STATUS_BANNER_PRESET: ComponentPreset = {
  id: 'status-banner',
  name: 'Status Banner',
  description: 'A semantic status banner with a success icon, descriptive message and status indicator.',
  subcategoryIds: ['essential'],

  html: STATUS_BANNER_HTML,
  css: STATUS_BANNER_CSS,
  previewComponent: StatusBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 180,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#F0FDF4' },
    { name: 'Border', hex: '#BBF7D0' },
    { name: 'Icon & Indicator Background', hex: '#DCFCE7' },
    { name: 'Title & Indicator Text', hex: '#166534' },
    { name: 'Description & Icon', hex: '#15803D' },
    { name: 'Status Dot', hex: '#16A34A' }
  ]
}