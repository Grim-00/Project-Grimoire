import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { DARK_ENVIRONMENT } from '../../../preview-environemnts'

const ANIMATED_GRID_HERO_CONTENT = `
<section class="grid-hero">
  <span class="grid-hero-eyebrow">
    <span class="grid-hero-status" aria-hidden="true"></span>
    Engineered for the future
  </span>

  <h1 class="grid-hero-title">
    Build beyond
    <span>boundaries.</span>
  </h1>

  <p class="grid-hero-description">
    Powerful infrastructure for ambitious developers.
    Build, deploy and scale without limitations.
  </p>

  <div class="grid-hero-actions">
    <a class="grid-hero-primary" href="/register">
      Start developing

      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>

    <a class="grid-hero-secondary" href="/docs">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
      </svg>

      Documentation
    </a>
  </div>

  <label class="grid-hero-motion">
    <input type="checkbox" />
    <span>Pause animation</span>
  </label>
</section>
`

export const ANIMATED_GRID_HERO_HTML = `
<div class="grid-hero-container">
  ${ANIMATED_GRID_HERO_CONTENT}
</div>
`

export const ANIMATED_GRID_HERO_CSS = `
.grid-hero-container {
  width: 100%;

  container-name: grid-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.grid-hero {
  --grid-size: 32px;
  --grid-duration: 7s;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;

  width: 100%;
  min-height: 420px;
  padding: clamp(40px, 8cqi, 100px) 24px;
  padding-bottom: max(72px, 8cqi);

  background: #09090b;
  color: #ffffff;

  text-align: center;
}

/* Grid background */

.grid-hero::before {
  content: '';

  position: absolute;
  z-index: -2;
  inset: 0;

  background-image:
    linear-gradient(
      rgba(129, 140, 248, 0.18) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(129, 140, 248, 0.18) 1px,
      transparent 1px
    );

  background-size:
    var(--grid-size) var(--grid-size);

  mask-image: linear-gradient(
    to bottom,
    transparent,
    #000000
  );

  pointer-events: none;

  animation:
    grid-hero-scroll var(--grid-duration) linear infinite;
}

/* Contrast and ambient lighting */

.grid-hero::after {
  content: '';

  position: absolute;
  z-index: -1;
  inset: 0;

  background:
    radial-gradient(
      ellipse at 50% 35%,
      #09090b 0%,
      transparent 75%
    ),
    radial-gradient(
      ellipse at 50% 100%,
      rgba(79, 70, 229, 0.22),
      transparent 65%
    );

  pointer-events: none;
}

@keyframes grid-hero-scroll {
  from {
    background-position: 0 0;
  }

  to {
    background-position: 0 var(--grid-size);
  }
}

/* Content */

.grid-hero-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 7px 12px;

  background: #18181b;
  color: #a5b4fc;

  border: 1px solid #3f3f46;
  border-radius: 999px;

  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 1px;

  text-transform: uppercase;
}

.grid-hero-status {
  flex-shrink: 0;

  width: 7px;
  height: 7px;

  background: #818cf8;

  border-radius: 50%;

  box-shadow: 0 0 10px rgba(129, 140, 248, 0.5);
}

.grid-hero-title {
  max-width: 820px;
  margin: 0;

  font-size: clamp(2rem, 6.5cqi, 4.75rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.grid-hero-title span {
  color: #a5b4fc;
}

.grid-hero-description {
  max-width: 560px;
  margin: 0;

  color: #a1a1aa;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

/* Actions */

.grid-hero-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 8px;
}

.grid-hero-primary,
.grid-hero-secondary {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 20px;

  border: 1px solid transparent;
  border-radius: 7px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.grid-hero-primary {
  background: #4f46e5;
  color: #ffffff;

  border-color: #818cf8;
}

.grid-hero-primary:hover {
  background: #4338ca;
}

.grid-hero-secondary {
  background: #18181b;
  color: #e4e4e7;

  border-color: #52525b;
}

.grid-hero-secondary:hover {
  background: #27272a;
  border-color: #818cf8;
}

.grid-hero-actions svg {
  flex-shrink: 0;
}

/* Animation control */

.grid-hero-motion {
  position: absolute;
  right: 16px;
  bottom: 16px;

  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 6px 10px;

  background: rgba(9, 9, 11, 0.75);
  color: #e2e8f0;

  border-radius: 5px;

  font-size: 0.6875rem;

  cursor: pointer;
}

.grid-hero-motion input {
  margin: 0;
  accent-color: #6366f1;
  cursor: pointer;
}

.grid-hero:has(.grid-hero-motion input:checked)::before {
  animation-play-state: paused;
}

.grid-hero a:focus-visible,
.grid-hero input:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 4px;
}

@container grid-hero (max-width: 480px) {
  .grid-hero {
    --grid-size: 24px;

    gap: 20px;
    padding: 36px 18px 72px;
  }

  .grid-hero-actions {
    flex-direction: column;

    width: 100%;
    max-width: 280px;
  }

  .grid-hero-eyebrow {
    letter-spacing: 0.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .grid-hero::before {
    animation: none;
  }

  .grid-hero-motion {
    display: none;
  }

  .grid-hero a {
    transition: none;
  }
}
`

const ANIMATED_GRID_HERO_PREVIEW_HTML = `
<div
  class="grid-hero-container"
  (click)="preventNavigation($event)"
>
  ${ANIMATED_GRID_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-animated-grid-hero-preview',
  standalone: true,
  template: ANIMATED_GRID_HERO_PREVIEW_HTML,
  styles: [
    ANIMATED_GRID_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class AnimatedGridHeroPreview {
  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }
}

export const ANIMATED_GRID_HERO_PRESET: ComponentPreset = {
  id: 'animated-grid-hero',
  name: 'Animated Grid Hero',
  description: 'A technology-inspired hero section with a seamlessly scrolling grid and gradient lighting.',
  subcategoryIds: ['animated'],

  html: ANIMATED_GRID_HERO_HTML,
  css: ANIMATED_GRID_HERO_CSS,
  previewComponent: AnimatedGridHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 480,
  defaultPreviewEnvironmentId: DARK_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#09090B' },
    { name: 'Title', hex: '#FFFFFF' },
    { name: 'Highlighted Text', hex: '#A5B4FC' },
    { name: 'Description', hex: '#A1A1AA' },
    { name: 'Grid Lines', hex: '#818CF82E' },
    { name: 'Ambient Light', hex: '#4F46E538' },
    { name: 'Badge & Secondary CTA', hex: '#18181B' },
    { name: 'Primary CTA', hex: '#4F46E5' },
    { name: 'Primary Hover', hex: '#4338CA' },
    { name: 'Secondary Hover', hex: '#27272A' },
    { name: 'Accent', hex: '#818CF8' }
  ]
}