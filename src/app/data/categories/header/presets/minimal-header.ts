import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const MINIMAL_HEADER_CONTENT = `
<header class="minimal-header">
  <a class="minimal-header-brand" href="/">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2 22 12 12 22 2 12Z" />
      <path d="M12 7 17 12 12 17 7 12Z" />
    </svg>

    <span>Brand.</span>
  </a>

  <nav
    class="minimal-header-nav"
    aria-label="Main navigation"
  >
    <a href="/" aria-current="page">Home</a>
    <a href="/features">Features</a>
    <a href="/about">About</a>
  </nav>

  <a class="minimal-header-cta" href="/register">
    Get started
  </a>
</header>
`

export const MINIMAL_HEADER_HTML = `
<div class="minimal-header-container">
  ${MINIMAL_HEADER_CONTENT}
</div>
`

export const MINIMAL_HEADER_CSS = `
.minimal-header-container {
  width: 100%;

  container-name: minimal-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.minimal-header {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 24px;

  width: 100%;
  padding: 18px 24px;

  background: #ffffff;

  border-bottom: 1px solid #e4e4e7;
}

.minimal-header-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: #18181b;

  font-size: 1.25rem;
  font-weight: 750;
  letter-spacing: -0.5px;

  text-decoration: none;
  white-space: nowrap;
}

.minimal-header-brand svg {
  flex-shrink: 0;
}

.minimal-header-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;

  margin-left: auto;
}

.minimal-header-nav a {
  color: #52525b;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;

  transition: color 150ms ease;
}

.minimal-header-nav a:hover,
.minimal-header-nav a[aria-current="page"] {
  color: #18181b;
}

.minimal-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 10px 16px;

  background: #18181b;
  color: #ffffff;

  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;
  white-space: nowrap;

  transition: background 150ms ease;
}

.minimal-header-cta:hover {
  background: #3f3f46;
}

.minimal-header a:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

@container minimal-header (max-width: 600px) {
  .minimal-header {
    flex-wrap: wrap;
    justify-content: space-between;

    gap: 16px;
    padding: 16px;
  }

  .minimal-header-nav {
    order: 3;

    justify-content: center;
    flex-basis: 100%;

    gap: 20px;
    margin-left: 0;
    padding-top: 16px;

    border-top: 1px solid #e4e4e7;
  }
}

@container minimal-header (max-width: 300px) {
  .minimal-header-cta {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .minimal-header a {
    transition: none;
  }
}
`

const MINIMAL_HEADER_PREVIEW_HTML = `
<div
  class="minimal-header-container"
  (click)="$event.preventDefault()"
>
  ${MINIMAL_HEADER_CONTENT}
</div>
`

@Component({
  selector: 'app-minimal-header-preview',
  standalone: true,
  template: MINIMAL_HEADER_PREVIEW_HTML,
  styles: [
    MINIMAL_HEADER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class MinimalHeaderPreview {}

export const MINIMAL_HEADER_PRESET: ComponentPreset = {
  id: 'minimal-header',
  name: 'Minimal Header',
  description: 'A clean responsive navigation header with a brand, navigation links and a call to action.',
  subcategoryIds: ['essential'],

  html: MINIMAL_HEADER_HTML,
  css: MINIMAL_HEADER_CSS,
  previewComponent: MinimalHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 240,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Brand & CTA', hex: '#18181B' },
    { name: 'Navigation', hex: '#52525B' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'CTA Hover', hex: '#3F3F46' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}