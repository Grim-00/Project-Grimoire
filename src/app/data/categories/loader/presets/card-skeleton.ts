import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const CARD_SKELETON_HTML = `
<div class="card-skeleton" role="status">

  <div class="card-skeleton-content" aria-hidden="true">

    <div class="card-skeleton-block card-skeleton-image"></div>

    <div class="card-skeleton-body">

      <div class="card-skeleton-block card-skeleton-title"></div>

      <div class="card-skeleton-block card-skeleton-line"></div>

      <div class="card-skeleton-block card-skeleton-line card-skeleton-short"></div>

      <div class="card-skeleton-footer">
        <div class="card-skeleton-block card-skeleton-avatar"></div>

        <div class="card-skeleton-footer-content">
          <div class="card-skeleton-block card-skeleton-name"></div>

          <div class="card-skeleton-block card-skeleton-date"></div>
        </div>
      </div>

    </div>

  </div>

  <span class="card-skeleton-label">
    Loading card...
  </span>

</div>
`

export const CARD_SKELETON_CSS = `
.card-skeleton {
  --card-width: 280px;
  --card-radius: 12px;
  --card-padding: 16px;
  --card-gap: 12px;

  --skeleton-radius: 4px;
  --skeleton-duration: 1.5s;

  --card-background: #ffffff;
  --card-border: #e4e4e7;

  --skeleton-base: #e4e4e7;
  --skeleton-highlight: #ffffff99;
  --skeleton-label-color: #18181b;

  position: relative;

  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  max-width: var(--card-width);

  font-family: system-ui, sans-serif;
}

/* Card container */

.card-skeleton-content {
  box-sizing: border-box;

  width: 100%;

  overflow: hidden;

  background: var(--card-background);

  border: 1px solid var(--card-border);
  border-radius: var(--card-radius);
}

/* Shared placeholder */

.card-skeleton-block {
  position: relative;

  overflow: hidden;

  background: var(--skeleton-base);

  border-radius: var(--skeleton-radius);
}

/* Image placeholder */

.card-skeleton-image {
  width: 100%;
  aspect-ratio: 16 / 9;

  border-radius: 0;
}

/* Body */

.card-skeleton-body {
  display: flex;
  flex-direction: column;
  gap: var(--card-gap);

  padding: var(--card-padding);
}

.card-skeleton-title {
  width: 65%;
  height: 18px;

  margin-bottom: 4px;
}

.card-skeleton-line {
  width: 100%;
  height: 10px;
}

.card-skeleton-short {
  width: 80%;
}

/* Footer */

.card-skeleton-footer {
  display: flex;
  align-items: center;
  gap: 10px;

  margin-top: 6px;
}

.card-skeleton-avatar {
  flex-shrink: 0;

  width: 32px;
  height: 32px;

  border-radius: 50%;
}

.card-skeleton-footer-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 6px;

  min-width: 0;
}

.card-skeleton-name {
  width: 65%;
  height: 10px;
}

.card-skeleton-date {
  width: 40%;
  height: 8px;
}

/* Shimmer effect */

.card-skeleton-block::after {
  content: '';

  position: absolute;
  inset: 0;

  background: linear-gradient(
    90deg,
    transparent,
    var(--skeleton-highlight),
    transparent
  );

  transform: translateX(-100%);

  animation:
    card-skeleton-shimmer
    var(--skeleton-duration)
    ease-in-out
    infinite;
}

@keyframes card-skeleton-shimmer {
  to {
    transform: translateX(100%);
  }
}

/* Accessible loading text */

.card-skeleton-label {
  position: absolute;

  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;

  overflow: hidden;
  clip-path: inset(50%);

  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .card-skeleton-block::after {
    animation: none;
    display: none;
  }

  .card-skeleton-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--skeleton-label-color);
    font-size: 0.75rem;
    text-align: center;
  }
}

@media (forced-colors: active) {
  .card-skeleton-block {
    background: GrayText;
    forced-color-adjust: none;
  }

  .card-skeleton-block::after {
    display: none;
  }
}
`

const CARD_SKELETON_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;

  width: min(100%, 280px);
}

:host-context([data-preview-environment="dark"])
  .card-skeleton {
    --card-background: #27272a;
    --card-border: #3f3f46;

    --skeleton-base: #3f3f46;
    --skeleton-highlight: #ffffff14;
    --skeleton-label-color: #ffffff;
}
`

@Component({
  selector: 'app-card-skeleton-preview',
  standalone: true,
  template: CARD_SKELETON_HTML,
  styles: [
    CARD_SKELETON_CSS,
    CARD_SKELETON_PREVIEW_CSS
  ],
})
export class CardSkeletonPreview {}

export const CARD_SKELETON_PRESET: ComponentPreset = {
  id: 'card-skeleton',
  name: 'Card Skeleton',
  description: 'An animated card placeholder with an image, title, description and author information.',
  subcategoryIds: ['skeleton'],

  html: CARD_SKELETON_HTML,
  css: CARD_SKELETON_CSS,
  previewComponent: CardSkeletonPreview,

  previewMinHeight: 400,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Card Background', hex: '#FFFFFF' },
    { name: 'Card Border & Skeleton Base', hex: '#E4E4E7' },
    { name: 'Shimmer Highlight', hex: '#FFFFFF99' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Card Background', hex: '#27272A' },
      { name: 'Card Border & Skeleton Base', hex: '#3F3F46' },
      { name: 'Shimmer Highlight', hex: '#FFFFFF14' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}