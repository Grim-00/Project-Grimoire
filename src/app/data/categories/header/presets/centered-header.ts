import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const CENTERED_HEADER_CONTENT = `
<header class="centered-header">
  <a class="centered-header-brand" href="/">
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M12 2v20" />
      <path d="m3.34 7 17.32 10" />
      <path d="m3.34 17 17.32-10" />
    </svg>

    <span>STUDIO.</span>
  </a>

  <nav
    class="centered-header-nav"
    aria-label="Main navigation"
  >
    <a href="/" aria-current="page">Home</a>
    <a href="/collection">Collection</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>
`

export const CENTERED_HEADER_HTML = `
<div class="centered-header-container">
  ${CENTERED_HEADER_CONTENT}
</div>
`

export const CENTERED_HEADER_CSS = `
.centered-header-container {
  width: 100%;

  container-name: centered-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.centered-header {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  width: 100%;
  padding: 28px 24px 18px;

  background: #ffffff;

  border-bottom: 1px solid #e4e4e7;
}

.centered-header-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: #18181b;

  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: 1px;

  text-decoration: none;
}

.centered-header-brand svg {
  flex-shrink: 0;
}

.centered-header-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 32px;
}

.centered-header-nav a {
  position: relative;

  padding: 8px 0;

  color: #71717a;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;

  transition: color 180ms ease;
}

.centered-header-nav a::after {
  content: '';

  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;

  height: 2px;

  background: #18181b;

  transform: scaleX(0);
  transform-origin: center;

  transition: transform 180ms ease;
}

.centered-header-nav a:hover,
.centered-header-nav a[aria-current="page"] {
  color: #18181b;
}

.centered-header-nav a:hover::after,
.centered-header-nav a[aria-current="page"]::after {
  transform: scaleX(1);
}

.centered-header a:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

@container centered-header (max-width: 480px) {
  .centered-header {
    gap: 14px;
    padding: 22px 16px 14px;
  }

  .centered-header-brand {
    font-size: 1.5rem;
  }

  .centered-header-brand svg {
    width: 26px;
    height: 26px;
  }

  .centered-header-nav {
    gap: 4px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .centered-header-nav a,
  .centered-header-nav a::after {
    transition: none;
  }
}
`

const CENTERED_HEADER_PREVIEW_HTML = `
<div
  class="centered-header-container"
  (click)="$event.preventDefault()"
>
  ${CENTERED_HEADER_CONTENT}
</div>
`

@Component({
  selector: 'app-centered-header-preview',
  standalone: true,
  template: CENTERED_HEADER_PREVIEW_HTML,
  styles: [
    CENTERED_HEADER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class CenteredHeaderPreview {}

export const CENTERED_HEADER_PRESET: ComponentPreset = {
  id: 'centered-header',
  name: 'Centered Header',
  description: 'An elegant centered brand header with animated navigation underlines.',
  subcategoryIds: ['essential'],

  html: CENTERED_HEADER_HTML,
  css: CENTERED_HEADER_CSS,
  previewComponent: CenteredHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 260,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Brand & Active Link', hex: '#18181B' },
    { name: 'Navigation', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}