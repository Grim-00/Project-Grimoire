import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { AURORA_ENVIRONMENT, SUNSET_ENVIRONMENT } from '../../../preview-environemnts'


const FLOATING_GLASS_HEADER_CONTENT = `
<header class="glass-header">
  <a class="glass-header-brand" href="/">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2 22 12 12 22 2 12Z" />
      <path d="M12 7 17 12 12 17 7 12Z" />
    </svg>

    <span>Brand.</span>
  </a>

  <nav
    class="glass-header-nav"
    aria-label="Main navigation"
  >
    <a href="/" aria-current="page">Home</a>
    <a href="/features">Features</a>
    <a href="/about">About</a>
  </nav>

  <a class="glass-header-cta" href="/register">
    Get started
  </a>
</header>
`

export const FLOATING_GLASS_HEADER_HTML = `
<div class="glass-header-container">
  ${FLOATING_GLASS_HEADER_CONTENT}
</div>
`

export const FLOATING_GLASS_HEADER_CSS = `
.glass-header-container {
  box-sizing: border-box;

  width: 100%;
  padding: 16px;

  container-name: glass-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.glass-header {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 24px;

  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 24px;

  background: rgba(23, 21, 45, 0.75);

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;

  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.glass-header-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: #ffffff;

  font-size: 1.25rem;
  font-weight: 750;
  letter-spacing: -0.5px;

  white-space: nowrap;
  text-decoration: none;
}

.glass-header-brand svg {
  flex-shrink: 0;
}

.glass-header-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;

  margin-left: auto;
}

.glass-header-nav a {
  color: #e2e8f0;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;

  transition: color 150ms ease;
}

.glass-header-nav a:hover,
.glass-header-nav a[aria-current="page"] {
  color: #ffffff;
}

.glass-header-nav a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.glass-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 10px 16px;

  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;
  white-space: nowrap;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.glass-header-cta:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.6);
}

.glass-header a:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

@container glass-header (max-width: 600px) {
  .glass-header {
    flex-wrap: wrap;
    justify-content: space-between;

    gap: 16px;
    padding: 16px;
  }

  .glass-header-nav {
    order: 3;

    flex-basis: 100%;
    justify-content: center;

    gap: 16px;
    margin-left: 0;
    padding-top: 16px;

    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }
}

@container glass-header (max-width: 320px) {
  .glass-header-cta {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .glass-header a {
    transition: none;
  }
}
`

const FLOATING_GLASS_HEADER_PREVIEW_HTML = `
<div
  class="glass-header-container"
  (click)="$event.preventDefault()"
>
  ${FLOATING_GLASS_HEADER_CONTENT}
</div>
`

@Component({
  selector: 'app-floating-glass-header-preview',
  standalone: true,
  template: FLOATING_GLASS_HEADER_PREVIEW_HTML,
  styles: [
    FLOATING_GLASS_HEADER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class FloatingGlassHeaderPreview {}

export const FLOATING_GLASS_HEADER_PRESET: ComponentPreset = {
  id: 'floating-glass-header',
  name: 'Floating Glass Header',
  description: 'A floating translucent navigation header with glassmorphism and background blur.',
  subcategoryIds: ['styled'],

  html: FLOATING_GLASS_HEADER_HTML,
  css: FLOATING_GLASS_HEADER_CSS,
  previewComponent: FloatingGlassHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 260,

  previewEnvironments: [
    AURORA_ENVIRONMENT,
    SUNSET_ENVIRONMENT
  ],

  defaultPreviewEnvironmentId: AURORA_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#17152DBF' },
    { name: 'Brand & Text', hex: '#FFFFFF' },
    { name: 'Navigation', hex: '#E2E8F0' },
    { name: 'Border', hex: '#FFFFFF59' },
    { name: 'CTA Background', hex: '#FFFFFF26' },
    { name: 'CTA Hover', hex: '#FFFFFF40' },
    { name: 'Shadow', hex: '#00000026' }
  ]
}