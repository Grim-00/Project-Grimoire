import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { DARK_ENVIRONMENT } from '../../../preview-environemnts'

const GLOW_HERO_CONTENT = `
<section class="glow-hero">
  <span class="glow-hero-eyebrow">
    The next generation
  </span>

  <h1 class="glow-hero-title">
    Make the impossible possible.
  </h1>

  <p class="glow-hero-description">
    A new way to design, build and create.
    Unlock your full potential.
  </p>

  <a class="glow-hero-cta" href="/explore">
    Discover more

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

  <label class="glow-hero-motion">
    <input type="checkbox" />
    <span>Pause animation</span>
  </label>
</section>
`

export const GLOW_HERO_HTML = `
<div class="glow-hero-container">
  ${GLOW_HERO_CONTENT}
</div>
`

export const GLOW_HERO_CSS = `
.glow-hero-container {
  width: 100%;

  container-name: glow-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.glow-hero {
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
  min-height: 400px;
  padding: clamp(40px, 8cqi, 100px) 24px;
  padding-bottom: max(72px, 8cqi);

  background: #09090b;
  color: #ffffff;

  text-align: center;
}

/* Animated ambient light */

.glow-hero::before {
  content: '';

  position: absolute;
  z-index: -1;
  bottom: -75%;
  left: 0;

  width: 100%;
  height: 130%;

  background: radial-gradient(
    ellipse at center,
    #6366f1 0%,
    rgba(67, 56, 202, 0.45) 35%,
    transparent 70%
  );

  border-radius: 50%;

  pointer-events: none;

  animation: glow-hero-pulse 5s ease-in-out infinite alternate;
}

@keyframes glow-hero-pulse {
  from {
    opacity: 0.5;
    transform: scale(0.85);
  }

  to {
    opacity: 0.9;
    transform: translateY(-10%) scale(1.2);
  }
}

/* Content */

.glow-hero-eyebrow {
  color: #a5b4fc;

  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 2px;

  text-transform: uppercase;
}

.glow-hero-title {
  max-width: 800px;
  margin: 0;

  font-size: clamp(2rem, 6.5cqi, 4.75rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.glow-hero-description {
  max-width: 540px;
  margin: 0;

  color: #cbd5e1;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

/* CTA */

.glow-hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  margin-top: 8px;
  padding: 12px 22px;

  background: #4f46e5;
  color: #ffffff;

  border: 1px solid #818cf8;
  border-radius: 8px;

  box-shadow: 0 0 24px rgba(99, 102, 241, 0.35);

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition:
    background 150ms ease,
    box-shadow 150ms ease;
}

.glow-hero-cta:hover {
  background: #4338ca;

  box-shadow: 0 0 32px rgba(99, 102, 241, 0.55);
}

.glow-hero-cta svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.glow-hero-cta:hover svg {
  transform: translateX(4px);
}

/* Animation control */

.glow-hero-motion {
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

.glow-hero-motion input {
  margin: 0;

  accent-color: #6366f1;

  cursor: pointer;
}

.glow-hero:has(.glow-hero-motion input:checked)::before {
  animation-play-state: paused;
}

.glow-hero a:focus-visible,
.glow-hero input:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

/* Responsive layout */

@container glow-hero (max-width: 480px) {
  .glow-hero {
    min-height: 360px;
    gap: 20px;
    padding: 36px 18px 72px;
  }

  .glow-hero-eyebrow {
    letter-spacing: 1.5px;
  }

  .glow-hero-cta {
    box-sizing: border-box;
    width: 100%;
    max-width: 260px;
  }
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
  .glow-hero::before {
    animation: none;
    opacity: 0.7;
  }

  .glow-hero-motion {
    display: none;
  }

  .glow-hero-cta,
  .glow-hero-cta svg {
    transition: none;
  }

  .glow-hero-cta:hover svg {
    transform: none;
  }
}
`

const GLOW_HERO_PREVIEW_HTML = `
<div
  class="glow-hero-container"
  (click)="preventNavigation($event)"
>
  ${GLOW_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-glow-hero-preview',
  standalone: true,
  template: GLOW_HERO_PREVIEW_HTML,
  styles: [
    GLOW_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class GlowHeroPreview {
  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }
}

export const GLOW_HERO_PRESET: ComponentPreset = {
  id: 'glow-hero',
  name: 'Glow Hero',
  description: 'A dark hero section with animated ambient lighting and a luminous call to action.',
  subcategoryIds: ['animated', 'styled'],

  html: GLOW_HERO_HTML,
  css: GLOW_HERO_CSS,
  previewComponent: GlowHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 460,
  defaultPreviewEnvironmentId: DARK_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#09090B' },
    { name: 'Title & CTA Text', hex: '#FFFFFF' },
    { name: 'Description', hex: '#CBD5E1' },
    { name: 'Eyebrow', hex: '#A5B4FC' },
    { name: 'Glow & Accent', hex: '#6366F1' },
    { name: 'CTA Background', hex: '#4F46E5' },
    { name: 'CTA Hover', hex: '#4338CA' },
    { name: 'CTA Border', hex: '#818CF8' },
    { name: 'Motion Control', hex: '#09090BBF' }
  ]
}