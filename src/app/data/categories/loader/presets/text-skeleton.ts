import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const TEXT_SKELETON_HTML = `
<div class="text-skeleton" role="status">
  <div class="text-skeleton-content" aria-hidden="true">
    <span class="text-skeleton-line text-skeleton-title"></span>

    <span class="text-skeleton-line"></span>
    <span class="text-skeleton-line"></span>
    <span class="text-skeleton-line text-skeleton-short"></span>
  </div>

  <span class="text-skeleton-label">
    Loading content...
  </span>
</div>
`

export const TEXT_SKELETON_CSS = `
.text-skeleton {
  --skeleton-width: 280px;
  --skeleton-line-height: 12px;
  --skeleton-title-height: 20px;
  --skeleton-gap: 10px;
  --skeleton-radius: 4px;
  --skeleton-duration: 1.5s;

  --skeleton-base: #e4e4e7;
  --skeleton-highlight: #ffffff99;
  --skeleton-label-color: #18181b;

  position: relative;

  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  max-width: var(--skeleton-width);

  font-family: system-ui, sans-serif;
}

.text-skeleton-content {
  display: flex;
  flex-direction: column;
  gap: var(--skeleton-gap);

  width: 100%;
}

/* Placeholder lines */

.text-skeleton-line {
  position: relative;

  display: block;

  width: 100%;
  height: var(--skeleton-line-height);

  overflow: hidden;

  background: var(--skeleton-base);

  border-radius: var(--skeleton-radius);
}

.text-skeleton-title {
  width: 60%;
  height: var(--skeleton-title-height);

  margin-bottom: 6px;
}

.text-skeleton-short {
  width: 75%;
}

/* Shimmer effect */

.text-skeleton-line::after {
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
    text-skeleton-shimmer
    var(--skeleton-duration)
    ease-in-out
    infinite;
}

@keyframes text-skeleton-shimmer {
  to {
    transform: translateX(100%);
  }
}

/* Accessible loading text */

.text-skeleton-label {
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
  .text-skeleton-line::after {
    animation: none;
    display: none;
  }

  .text-skeleton-label {
    position: static;

    width: auto;
    height: auto;
    margin: 0;

    overflow: visible;
    clip-path: none;

    color: var(--skeleton-label-color);
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .text-skeleton-line {
    background: GrayText;
    forced-color-adjust: none;
  }

  .text-skeleton-line::after {
    display: none;
  }
}
`

const TEXT_SKELETON_PREVIEW_CSS = `
:host {
  display: grid;
  place-items: center;

  width: min(100%, 280px);
}

:host-context([data-preview-environment="dark"])
  .text-skeleton {
    --skeleton-base: #3f3f46;
    --skeleton-highlight: #ffffff14;
    --skeleton-label-color: #ffffff;
}
`

@Component({
  selector: 'app-text-skeleton-preview',
  standalone: true,
  template: TEXT_SKELETON_HTML,
  styles: [
    TEXT_SKELETON_CSS,
    TEXT_SKELETON_PREVIEW_CSS
  ],
})
export class TextSkeletonPreview {}

export const TEXT_SKELETON_PRESET: ComponentPreset = {
  id: 'text-skeleton',
  name: 'Text Skeleton',
  description: 'A shimmering content placeholder that simulates a heading and multiple lines of text.',
  subcategoryIds: ['skeleton'],

  html: TEXT_SKELETON_HTML,
  css: TEXT_SKELETON_CSS,
  previewComponent: TextSkeletonPreview,

  previewMinHeight: 180,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Skeleton Base', hex: '#E4E4E7' },
    { name: 'Shimmer Highlight', hex: '#FFFFFF99' },
    { name: 'Loading Text', hex: '#18181B' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Skeleton Base', hex: '#3F3F46' },
      { name: 'Shimmer Highlight', hex: '#FFFFFF14' },
      { name: 'Loading Text', hex: '#FFFFFF' }
    ]
  }
}