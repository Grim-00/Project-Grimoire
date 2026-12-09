import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const GRADIENT_HEADER_CONTENT = `
<header class="gradient-header">
  <a class="gradient-header-brand" href="/">
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M3 19 12 4 21 19Z" />
      <path d="M7 13h10" />
    </svg>

    <span>Horizon</span>
  </a>

  <nav
    class="gradient-header-nav"
    aria-label="Main navigation"
  >
    <a href="/" aria-current="page">Home</a>
    <a href="/products">Products</a>
    <a href="/about">About</a>
  </nav>

  <a class="gradient-header-cta" href="/explore">
    Explore

    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  </a>
</header>
`

export const GRADIENT_HEADER_HTML = `
<div class="gradient-header-container">
  ${GRADIENT_HEADER_CONTENT}
</div>
`

export const GRADIENT_HEADER_CSS = `
.gradient-header-container {
  width: 100%;

  container-name: gradient-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.gradient-header {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 24px;

  width: 100%;
  padding: 20px 24px;

  background: linear-gradient(
    135deg,
    #4f46e5,
    #be185d
  );
}

/* Decorative shapes */

.gradient-header::before,
.gradient-header::after {
  content: '';

  position: absolute;
  z-index: -1;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.08);

  pointer-events: none;
}

.gradient-header::before {
  top: -110px;
  right: 15%;

  width: 240px;
  height: 240px;
}

.gradient-header::after {
  bottom: -180px;
  right: -40px;

  width: 300px;
  height: 300px;
}

.gradient-header-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: #ffffff;

  font-size: 1.25rem;
  font-weight: 750;
  letter-spacing: -0.5px;

  text-decoration: none;
  white-space: nowrap;
}

.gradient-header-brand svg {
  flex-shrink: 0;
}

.gradient-header-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;

  margin-left: auto;
}

.gradient-header-nav a {
  position: relative;

  padding: 6px 0;

  color: #ffffff;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;
}

.gradient-header-nav a::after {
  content: '';

  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;

  height: 2px;

  background: #ffffff;

  transform: scaleX(0);
  transform-origin: left;

  transition: transform 200ms ease;
}

.gradient-header-nav a:hover::after,
.gradient-header-nav a[aria-current="page"]::after {
  transform: scaleX(1);
}

.gradient-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 10px 16px;

  background: #ffffff;
  color: #4338ca;

  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 650;

  text-decoration: none;
  white-space: nowrap;

  transition:
    background 150ms ease,
    box-shadow 150ms ease;
}

.gradient-header-cta svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.gradient-header-cta:hover {
  background: #e0e7ff;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.gradient-header-cta:hover svg {
  transform: translateX(3px);
}

.gradient-header-cta:active {
  background: #c7d2fe;
}

.gradient-header a:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

@container gradient-header (max-width: 600px) {
  .gradient-header {
    flex-wrap: wrap;
    justify-content: space-between;

    gap: 16px;
    padding: 16px;
  }

  .gradient-header-nav {
    order: 3;

    flex-basis: 100%;
    justify-content: center;

    gap: 20px;
    margin-left: 0;
    padding-top: 16px;

    border-top: 1px solid rgba(255, 255, 255, 0.25);
  }
}

@container gradient-header (max-width: 320px) {
  .gradient-header-cta {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gradient-header-nav a::after,
  .gradient-header-cta,
  .gradient-header-cta svg {
    transition: none;
  }

  .gradient-header-cta:hover svg {
    transform: none;
  }
}
`

const GRADIENT_HEADER_PREVIEW_HTML = `
<div
  class="gradient-header-container"
  (click)="$event.preventDefault()"
>
  ${GRADIENT_HEADER_CONTENT}
</div>
`

@Component({
  selector: 'app-gradient-header-preview',
  standalone: true,
  template: GRADIENT_HEADER_PREVIEW_HTML,
  styles: [
    GRADIENT_HEADER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class GradientHeaderPreview {}

export const GRADIENT_HEADER_PRESET: ComponentPreset = {
  id: 'gradient-header',
  name: 'Gradient Header',
  description: 'A colorful navigation header with a vibrant gradient, decorative shapes and animated links.',
  subcategoryIds: ['styled'],

  html: GRADIENT_HEADER_HTML,
  css: GRADIENT_HEADER_CSS,
  previewComponent: GradientHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 240,

  previewColors: [
    { name: 'Gradient Start', hex: '#4F46E5' },
    { name: 'Gradient End', hex: '#BE185D' },
    { name: 'Text & CTA Background', hex: '#FFFFFF' },
    { name: 'CTA Text', hex: '#4338CA' },
    { name: 'CTA Hover', hex: '#E0E7FF' },
    { name: 'CTA Active', hex: '#C7D2FE' },
    { name: 'Decorations', hex: '#FFFFFF14' }
  ]
}