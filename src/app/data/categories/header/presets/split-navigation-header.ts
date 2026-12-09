import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const SPLIT_NAVIGATION_HEADER_CONTENT = `
<header class="split-header">
  <nav
    class="split-header-nav split-header-nav--left"
    aria-label="Shop navigation"
  >
    <a href="/shop">Shop</a>
    <a href="/explore">Explore</a>
  </nav>

  <a class="split-header-brand" href="/">
    STUDIO.
  </a>

  <nav
    class="split-header-nav split-header-nav--right"
    aria-label="Company navigation"
  >
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>
`

export const SPLIT_NAVIGATION_HEADER_HTML = `
<div class="split-header-container">
  ${SPLIT_NAVIGATION_HEADER_CONTENT}
</div>
`

export const SPLIT_NAVIGATION_HEADER_CSS = `
.split-header-container {
  width: 100%;

  container-name: split-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.split-header {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);

  align-items: center;
  gap: 24px;

  width: 100%;
  padding: 24px;

  background: #ffffff;

  border-bottom: 1px solid #e4e4e7;
}

.split-header-brand {
  justify-self: center;

  color: #18181b;

  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 2px;

  text-decoration: none;
  white-space: nowrap;
}

.split-header-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  min-width: 0;
  gap: 12px 24px;
}

.split-header-nav--left {
  justify-content: flex-start;
}

.split-header-nav--right {
  justify-content: flex-end;
}

.split-header-nav a {
  padding: 6px 0;

  color: #52525b;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;

  transition: color 150ms ease;
}

.split-header-nav a:hover {
  color: #4f46e5;
}

.split-header-nav a[aria-current="page"] {
  color: #18181b;
  text-decoration: underline;
  text-underline-offset: 5px;
}

.split-header a:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

@container split-header (max-width: 600px) {
  .split-header {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 16px;
    padding: 20px 16px;
  }

  .split-header-brand {
    grid-column: 1 / -1;
    grid-row: 1;

    padding-bottom: 8px;
  }

  .split-header-nav--left,
  .split-header-nav--right {
    justify-content: center;
    gap: 12px 20px;
  }
}

@container split-header (max-width: 320px) {
  .split-header {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-header-nav a {
    transition: none;
  }
}
`

const SPLIT_NAVIGATION_HEADER_PREVIEW_HTML = `
<div
  class="split-header-container"
  (click)="$event.preventDefault()"
>
  ${SPLIT_NAVIGATION_HEADER_CONTENT}
</div>
`

@Component({
  selector: 'app-split-navigation-header-preview',
  standalone: true,
  template: SPLIT_NAVIGATION_HEADER_PREVIEW_HTML,
  styles: [
    SPLIT_NAVIGATION_HEADER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class SplitNavigationHeaderPreview {}

export const SPLIT_NAVIGATION_HEADER_PRESET: ComponentPreset = {
  id: 'split-navigation-header',
  name: 'Split Navigation Header',
  description: 'A symmetrical header with a centered brand and two independent navigation groups.',
  subcategoryIds: ['essential'],

  html: SPLIT_NAVIGATION_HEADER_HTML,
  css: SPLIT_NAVIGATION_HEADER_CSS,
  previewComponent: SplitNavigationHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 240,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Brand', hex: '#18181B' },
    { name: 'Navigation', hex: '#52525B' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Hover', hex: '#4F46E5' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}