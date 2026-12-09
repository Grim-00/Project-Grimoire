import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { DARK_ENVIRONMENT } from '../../../preview-environemnts'

const PORTFOLIO_HERO_PORTRAIT = `
<svg
  class="portfolio-hero-portrait"
  viewBox="0 0 320 380"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <rect
    width="320" height="380"
    rx="160"
    fill="#27272a"
  />

  <circle cx="160" cy="176" r="120" fill="#3f3f46" />

  <circle
    cx="160" cy="138" r="56"
    fill="#a1a1aa"
  />

  <path
    d="M55 293
      a105 105 0 0 1 210 0
      v22H55Z"
    fill="#a1a1aa"
  />

  <path
    d="M55 336H265"
    stroke="#52525b"
    stroke-width="2"
    stroke-dasharray="4 6"
  />
</svg>
`

const PORTFOLIO_HERO_ARROW = `
<svg
  width="16" height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M5 19 19 5M7 5h12v12" />
</svg>
`

const PORTFOLIO_HERO_CONTENT = `
<section class="portfolio-hero">

  <div class="portfolio-hero-top">
    <span class="portfolio-hero-availability">
      <span
        class="portfolio-hero-status"
        aria-hidden="true"
      ></span>

      Available for work
    </span>

    <span class="portfolio-hero-location">
      Based on Earth
    </span>
  </div>

  <div class="portfolio-hero-main">

    <div class="portfolio-hero-content">
      <span class="portfolio-hero-intro">
        Hey, I'm Alex.
      </span>

      <h1 class="portfolio-hero-title">
        Creative developer
        <span>&amp; designer.</span>
      </h1>

      <p class="portfolio-hero-description">
        I build thoughtful digital experiences for people
        and brands. Combining clean code, meaningful design
        and a passion for creating things.
      </p>

      <div class="portfolio-hero-actions">
        <a class="portfolio-hero-cta" href="/work">
          View my work
          ${PORTFOLIO_HERO_ARROW}
        </a>

        <a class="portfolio-hero-contact" href="/contact">
          Get in touch
        </a>
      </div>
    </div>

    <div class="portfolio-hero-visual">

      <div class="portfolio-hero-portrait-frame">
        ${PORTFOLIO_HERO_PORTRAIT}
      </div>

      <span
        class="portfolio-hero-decoration"
        aria-hidden="true"
      >
        <svg
          width="42" height="42"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
        >
          <path d="M24 4v40M4 24h40" />
          <path d="M10 10l28 28M38 10 10 38" />
        </svg>
      </span>

    </div>
  </div>

  <div class="portfolio-hero-footer">
    <nav
      class="portfolio-hero-socials"
      aria-label="Social profiles"
    >
      <a href="/github">
        GitHub
        ${PORTFOLIO_HERO_ARROW}
      </a>

      <a href="/linkedin">
        LinkedIn
        ${PORTFOLIO_HERO_ARROW}
      </a>

      <a href="/contact">
        Email
        ${PORTFOLIO_HERO_ARROW}
      </a>
    </nav>

    <span class="portfolio-hero-footer-note">
      Designed with purpose.
    </span>
  </div>

</section>
`

export const PORTFOLIO_HERO_HTML = `
<div class="portfolio-hero-container">
  ${PORTFOLIO_HERO_CONTENT}
</div>
`

export const PORTFOLIO_HERO_CSS = `
.portfolio-hero-container {
  width: 100%;

  container-name: portfolio-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.portfolio-hero {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: clamp(32px, 6cqi, 72px);

  width: 100%;
  min-height: 420px;
  padding: clamp(28px, 5cqi, 72px);

  background: #18181b;
  color: #ffffff;
}

/* Top bar */

.portfolio-hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.portfolio-hero-availability {
  display: inline-flex;
  align-items: center;
  gap: 9px;

  padding: 7px 12px;

  background: #27272a;
  color: #d4d4d8;

  border: 1px solid #3f3f46;
  border-radius: 999px;

  font-size: 0.75rem;
  font-weight: 500;
}

.portfolio-hero-status {
  flex-shrink: 0;

  width: 8px;
  height: 8px;

  background: #a3e635;
  border-radius: 50%;

  box-shadow: 0 0 10px rgba(163, 230, 53, 0.4);
}

.portfolio-hero-location {
  color: #a1a1aa;

  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 1.5px;

  text-transform: uppercase;
}

/* Main layout */

.portfolio-hero-main {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(24px, 5cqi, 64px);
}

.portfolio-hero-content {
  display: flex;
  flex-direction: column;
  gap: 20px;

  min-width: 0;
}

.portfolio-hero-intro {
  color: #a1a1aa;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  font-weight: 500;
}

.portfolio-hero-title {
  margin: 0;

  font-size: clamp(2rem, 6cqi, 4.75rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.portfolio-hero-title span {
  display: block;

  color: #a3e635;
}

.portfolio-hero-description {
  max-width: 460px;
  margin: 0;

  color: #a1a1aa;

  font-size: clamp(0.875rem, 1.8cqi, 1.125rem);
  line-height: 1.7;
}

/* Actions */

.portfolio-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;

  margin-top: 8px;
}

.portfolio-hero-cta {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 13px 22px;

  background: #a3e635;
  color: #18181b;

  border-radius: 999px;

  font-size: 0.875rem;
  font-weight: 700;

  text-decoration: none;

  transition:
    background 180ms ease,
    transform 180ms ease;
}

.portfolio-hero-cta:hover {
  background: #bef264;

  transform: translateY(-2px);
}

.portfolio-hero-cta:active {
  transform: translateY(0);
}

.portfolio-hero-cta svg {
  flex-shrink: 0;

  transition: transform 180ms ease;
}

.portfolio-hero-cta:hover svg {
  transform: translate(2px, -2px);
}

.portfolio-hero-contact {
  color: #d4d4d8;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: underline;
  text-underline-offset: 5px;

  transition: color 150ms ease;
}

.portfolio-hero-contact:hover {
  color: #a3e635;
}

/* Portrait */

.portfolio-hero-visual {
  position: relative;

  justify-self: center;

  width: 100%;
  max-width: 320px;
  min-width: 0;
}

.portfolio-hero-portrait-frame {
  box-sizing: border-box;

  overflow: hidden;

  width: 100%;
  aspect-ratio: 320 / 380;

  background: #27272a;

  border: 1px solid #3f3f46;
  border-radius: 999px;
}

.portfolio-hero-portrait {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;

  transition: transform 350ms ease;
}

.portfolio-hero-portrait-frame:hover
  .portfolio-hero-portrait {
    transform: scale(1.04);
}

/* Decorative sticker */

.portfolio-hero-decoration {
  position: absolute;
  right: 0;
  bottom: 8%;

  display: grid;
  place-items: center;

  width: clamp(48px, 9cqi, 88px);
  aspect-ratio: 1;

  background: #a3e635;
  color: #18181b;

  border-radius: 50%;

  transform: rotate(12deg);

  pointer-events: none;

  transition: transform 250ms ease;
}

.portfolio-hero-decoration svg {
  width: 55%;
  height: 55%;
}

.portfolio-hero-visual:hover
  .portfolio-hero-decoration {
    transform: rotate(45deg);
}

/* Footer */

.portfolio-hero-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;

  padding-top: 20px;

  border-top: 1px solid #3f3f46;
}

.portfolio-hero-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.portfolio-hero-socials a {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  color: #a1a1aa;

  font-size: 0.8125rem;
  font-weight: 500;

  text-decoration: none;

  transition: color 150ms ease;
}

.portfolio-hero-socials a svg {
  width: 13px;
  height: 13px;
}

.portfolio-hero-socials a:hover {
  color: #a3e635;
}

.portfolio-hero-footer-note {
  color: #a1a1aa;

  font-size: 0.75rem;
}

.portfolio-hero a:focus-visible {
  outline: 2px solid #a3e635;
  outline-offset: 4px;
}

/* Responsive layout */

@container portfolio-hero (max-width: 640px) {
  .portfolio-hero {
    gap: 32px;
    padding: 32px 24px;
  }

  .portfolio-hero-main {
    grid-template-columns: minmax(0, 1fr);

    gap: 32px;
  }

  .portfolio-hero-content {
    align-items: center;

    text-align: center;
  }

  .portfolio-hero-actions {
    justify-content: center;
  }

  .portfolio-hero-visual {
    max-width: 240px;
  }

  .portfolio-hero-footer {
    justify-content: center;
  }

  .portfolio-hero-socials {
    justify-content: center;
  }
}

@container portfolio-hero (max-width: 360px) {
  .portfolio-hero {
    padding: 28px 16px;
  }

  .portfolio-hero-top {
    justify-content: center;
  }

  .portfolio-hero-actions {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .portfolio-hero a,
  .portfolio-hero-cta svg,
  .portfolio-hero-portrait,
  .portfolio-hero-decoration {
    transition: none;
  }

  .portfolio-hero-cta:hover,
  .portfolio-hero-cta:hover svg,
  .portfolio-hero-portrait-frame:hover
    .portfolio-hero-portrait {
      transform: none;
  }

  .portfolio-hero-visual:hover
    .portfolio-hero-decoration {
      transform: rotate(12deg);
  }
}
`

const PORTFOLIO_HERO_PREVIEW_HTML = `
<div
  class="portfolio-hero-container"
  (click)="$event.preventDefault()"
>
  ${PORTFOLIO_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-portfolio-hero-preview',
  standalone: true,
  template: PORTFOLIO_HERO_PREVIEW_HTML,
  styles: [
    PORTFOLIO_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class PortfolioHeroPreview {}

export const PORTFOLIO_HERO_PRESET: ComponentPreset = {
  id: 'portfolio-hero',
  name: 'Portfolio Hero',
  description: 'A modern personal portfolio hero with a portrait, availability indicator, social links and lime accents.',
  subcategoryIds: ['showcase'],

  html: PORTFOLIO_HERO_HTML,
  css: PORTFOLIO_HERO_CSS,
  previewComponent: PortfolioHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 520,
  defaultPreviewEnvironmentId: DARK_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Surface', hex: '#27272A' },
    { name: 'Border', hex: '#3F3F46' },
    { name: 'Title', hex: '#FFFFFF' },
    { name: 'Secondary Text', hex: '#D4D4D8' },
    { name: 'Muted Text', hex: '#A1A1AA' },
    { name: 'Accent', hex: '#A3E635' },
    { name: 'Accent Hover', hex: '#BEF264' },
    { name: 'Portrait Details', hex: '#52525B' }
  ]
}