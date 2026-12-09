import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { SAND_ENVIRONMENT } from '../../../preview-environemnts'

const NEO_BRUTALIST_HEADER_CONTENT = `
<header class="neo-header">
  <a class="neo-header-brand" href="/">
    BRAND.
  </a>

  <nav
    class="neo-header-nav"
    aria-label="Main navigation"
  >
    <a href="/" aria-current="page">Home</a>
    <a href="/work">Work</a>
    <a href="/about">About</a>
  </nav>

  <a class="neo-header-cta" href="/register">
    Join us

    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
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

export const NEO_BRUTALIST_HEADER_HTML = `
<div class="neo-header-container">
  ${NEO_BRUTALIST_HEADER_CONTENT}
</div>
`

export const NEO_BRUTALIST_HEADER_CSS = `
.neo-header-container {
  box-sizing: border-box;

  width: 100%;
  padding: 12px 18px 18px 12px;

  container-name: neo-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.neo-header {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 24px;

  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 18px 24px;

  background: #facc15;
  color: #171717;

  border: 3px solid #171717;

  box-shadow: 6px 6px 0 #171717;
}

.neo-header-brand {
  color: #171717;

  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -1px;

  text-decoration: none;
  white-space: nowrap;
}

.neo-header-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;

  margin-left: auto;
}

.neo-header-nav a {
  color: #171717;

  font-size: 0.875rem;
  font-weight: 800;

  text-transform: uppercase;
  text-decoration: none;
}

.neo-header-nav a:hover,
.neo-header-nav a[aria-current="page"] {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
}

.neo-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 10px 16px;

  background: #ffffff;
  color: #171717;

  border: 2px solid #171717;

  box-shadow: 3px 3px 0 #171717;

  font-size: 0.875rem;
  font-weight: 800;

  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;

  transition:
    background 150ms ease,
    transform 150ms ease,
    box-shadow 150ms ease;
}

.neo-header-cta svg {
  flex-shrink: 0;
}

.neo-header-cta:hover {
  background: #fef08a;

  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 #171717;
}

.neo-header-cta:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}

.neo-header a:focus-visible {
  outline: 2px dashed #171717;
  outline-offset: 4px;
}

@container neo-header (max-width: 600px) {
  .neo-header {
    flex-wrap: wrap;
    justify-content: space-between;

    gap: 16px;
    padding: 16px;
  }

  .neo-header-nav {
    order: 3;

    flex-basis: 100%;
    justify-content: center;

    gap: 16px;
    margin-left: 0;
    padding-top: 16px;

    border-top: 2px solid #171717;
  }
}

@container neo-header (max-width: 320px) {
  .neo-header-brand {
    font-size: 1.25rem;
  }

  .neo-header-cta {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .neo-header-cta {
    transition: none;
  }

  .neo-header-cta:hover,
  .neo-header-cta:active {
    transform: none;
    box-shadow: 3px 3px 0 #171717;
  }

  .neo-header-cta:active {
    background: #fde047;
  }
}
`

const NEO_BRUTALIST_HEADER_PREVIEW_HTML = `
<div
  class="neo-header-container"
  (click)="$event.preventDefault()"
>
  ${NEO_BRUTALIST_HEADER_CONTENT}
</div>
`

const NEO_BRUTALIST_HEADER_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

:host-context([data-preview-environment="dark"])
  .neo-header {
    box-shadow: 6px 6px 0 #a1a1aa;
}
`

@Component({
  selector: 'app-neo-brutalist-header-preview',
  standalone: true,
  template: NEO_BRUTALIST_HEADER_PREVIEW_HTML,
  styles: [
    NEO_BRUTALIST_HEADER_CSS,
    NEO_BRUTALIST_HEADER_PREVIEW_CSS
  ],
})
export class NeoBrutalistHeaderPreview {}

export const NEO_BRUTALIST_HEADER_PRESET: ComponentPreset = {
  id: 'neo-brutalist-header',
  name: 'Neo-brutalist Header',
  description: 'A bold navigation header with vivid colors, heavy borders and tactile interactions.',
  subcategoryIds: ['styled'],

  html: NEO_BRUTALIST_HEADER_HTML,
  css: NEO_BRUTALIST_HEADER_CSS,
  previewComponent: NeoBrutalistHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 260,

  previewEnvironments: [
    SAND_ENVIRONMENT
  ],

  defaultPreviewEnvironmentId: SAND_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FACC15' },
    { name: 'Text, Border & Shadow', hex: '#171717' },
    { name: 'CTA Background', hex: '#FFFFFF' },
    { name: 'CTA Hover', hex: '#FEF08A' },
    { name: 'Reduced Motion Active', hex: '#FDE047' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background', hex: '#FACC15' },
      { name: 'Text & Border', hex: '#171717' },
      { name: 'Outer Shadow', hex: '#A1A1AA' },
      { name: 'CTA Background', hex: '#FFFFFF' },
      { name: 'CTA Hover', hex: '#FEF08A' },
      { name: 'CTA Shadow', hex: '#171717' },
      { name: 'Reduced Motion Active', hex: '#FDE047' }
    ]
  }
}