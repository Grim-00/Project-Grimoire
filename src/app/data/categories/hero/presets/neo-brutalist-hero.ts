import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { SAND_ENVIRONMENT } from '../../../preview-environemnts'

const NEO_BRUTALIST_HERO_STICKER = `
<svg
  class="neo-hero-sticker"
  viewBox="0 0 200 200"
  aria-hidden="true"
>
  <path
    d="M100 6
      124 54
      175 34
      152 83
      194 118
      139 126
      124 188
      90 143
      35 163
      52 110
      10 77
      65 62Z"
    fill="#ffffff"
    stroke="#171717"
    stroke-width="4"
    stroke-linejoin="round"
  />

  <text
    x="100"
    y="106"
    text-anchor="middle"
    fill="#171717"
    font-family="system-ui, sans-serif"
    font-size="22"
    font-weight="900"
  >
    CREATE!
  </text>
</svg>
`

const NEO_BRUTALIST_HERO_CONTENT = `
<section class="neo-hero">
  <div class="neo-hero-badge">
    No boring designs.
  </div>

  <div class="neo-hero-main">
    <h1 class="neo-hero-title">
      <span>Build.</span>
      <span>Break.</span>
      <span>Repeat.</span>
    </h1>

    <div class="neo-hero-visual">
      ${NEO_BRUTALIST_HERO_STICKER}
    </div>
  </div>

  <div class="neo-hero-footer">
    <a class="neo-hero-cta" href="/register">
      Get started

      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>

    <p class="neo-hero-description">
      Make something bold. Create without limits.
    </p>
  </div>
</section>
`

export const NEO_BRUTALIST_HERO_HTML = `
<div class="neo-hero-container">
  ${NEO_BRUTALIST_HERO_CONTENT}
</div>
`

export const NEO_BRUTALIST_HERO_CSS = `
.neo-hero-container {
  box-sizing: border-box;

  width: 100%;
  padding: 8px 16px 16px 8px;

  container-name: neo-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.neo-hero {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: clamp(24px, 4cqi, 48px);

  width: 100%;
  padding: clamp(24px, 5cqi, 64px);

  background: #facc15;
  color: #171717;

  border: 3px solid #171717;

  box-shadow: 8px 8px 0 #171717;
}

.neo-hero-badge {
  align-self: flex-start;

  padding: 6px 12px;

  background: #ffffff;
  color: #171717;

  border: 2px solid #171717;

  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;

  text-transform: uppercase;
}

.neo-hero-main {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: center;
  gap: 24px;
}

.neo-hero-title {
  display: flex;
  flex-direction: column;

  min-width: 0;
  margin: 0;

  font-size: clamp(2.5rem, 10.5cqi, 8.5rem);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.065em;

  text-transform: uppercase;

  overflow-wrap: anywhere;
}

.neo-hero-title span {
  display: block;
}

/* Decorative sticker */

.neo-hero-visual {
  display: grid;
  place-items: center;

  min-width: 0;
  padding: 10px;
}

.neo-hero-sticker {
  display: block;

  width: 100%;
  max-width: 230px;
  height: auto;

  transform: rotate(12deg);

  filter: drop-shadow(4px 4px 0 #171717);

  transition: transform 200ms ease;
}

.neo-hero-visual:hover .neo-hero-sticker {
  transform: rotate(0deg) scale(1.05);
}

/* Footer */

.neo-hero-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px 28px;
}

.neo-hero-description {
  max-width: 280px;
  margin: 0;

  color: #171717;

  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.6;
}

.neo-hero-cta {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 20px;

  background: #ffffff;
  color: #171717;

  border: 2px solid #171717;

  box-shadow: 4px 4px 0 #171717;

  font-size: 0.875rem;
  font-weight: 800;

  text-transform: uppercase;
  text-decoration: none;

  transition:
    background 150ms ease,
    transform 150ms ease,
    box-shadow 150ms ease;
}

.neo-hero-cta svg {
  flex-shrink: 0;
}

.neo-hero-cta:hover {
  background: #fef08a;

  transform: translate(-2px, -2px);

  box-shadow: 6px 6px 0 #171717;
}

.neo-hero-cta:active {
  transform: translate(4px, 4px);

  box-shadow: none;
}

.neo-hero-cta:focus-visible {
  outline: 2px dashed #171717;
  outline-offset: 5px;
}

/* Responsive layout */

@container neo-hero (max-width: 560px) {
  .neo-hero {
    gap: 24px;
    padding: 24px 18px;
  }

  .neo-hero-main {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .neo-hero-title {
    font-size: clamp(2.25rem, 12cqi, 4rem);
  }

  .neo-hero-visual {
    justify-self: end;

    width: 38%;
    max-width: 140px;

    padding: 8px;
  }

  .neo-hero-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}

@container neo-hero (max-width: 320px) {
  .neo-hero-cta {
    width: 100%;
    padding: 12px 10px;
  }

  .neo-hero-badge {
    font-size: 0.625rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .neo-hero-cta,
  .neo-hero-sticker {
    transition: none;
  }

  .neo-hero-visual:hover .neo-hero-sticker {
    transform: rotate(12deg);
  }

  .neo-hero-cta:hover,
  .neo-hero-cta:active {
    transform: none;
    box-shadow: 4px 4px 0 #171717;
  }

  .neo-hero-cta:active {
    background: #fde047;
  }
}
`

const NEO_BRUTALIST_HERO_PREVIEW_HTML = `
<div
  class="neo-hero-container"
  (click)="$event.preventDefault()"
>
  ${NEO_BRUTALIST_HERO_CONTENT}
</div>
`

const NEO_BRUTALIST_HERO_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

:host-context([data-preview-environment="dark"])
  .neo-hero {
    box-shadow: 8px 8px 0 #a1a1aa;
}
`

@Component({
  selector: 'app-neo-brutalist-hero-preview',
  standalone: true,
  template: NEO_BRUTALIST_HERO_PREVIEW_HTML,
  styles: [
    NEO_BRUTALIST_HERO_CSS,
    NEO_BRUTALIST_HERO_PREVIEW_CSS
  ],
})
export class NeoBrutalistHeroPreview {}

export const NEO_BRUTALIST_HERO_PRESET: ComponentPreset = {
  id: 'neo-brutalist-hero',
  name: 'Neo-brutalist Hero',
  description: 'A bold hero section with oversized typography, hard shadows and a playful decorative sticker.',
  subcategoryIds: ['styled'],

  html: NEO_BRUTALIST_HERO_HTML,
  css: NEO_BRUTALIST_HERO_CSS,
  previewComponent: NeoBrutalistHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 480,

  previewEnvironments: [
    SAND_ENVIRONMENT
  ],

  defaultPreviewEnvironmentId: SAND_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FACC15' },
    { name: 'Text, Border & Shadow', hex: '#171717' },
    { name: 'Badge, Sticker & CTA', hex: '#FFFFFF' },
    { name: 'CTA Hover', hex: '#FEF08A' },
    { name: 'Reduced Motion Active', hex: '#FDE047' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background', hex: '#FACC15' },
      { name: 'Text & Border', hex: '#171717' },
      { name: 'Outer Shadow', hex: '#A1A1AA' },
      { name: 'Badge, Sticker & CTA', hex: '#FFFFFF' },
      { name: 'Inner Shadows', hex: '#171717' },
      { name: 'CTA Hover', hex: '#FEF08A' },
      { name: 'Reduced Motion Active', hex: '#FDE047' }
    ]
  }
}