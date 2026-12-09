import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { DARK_ENVIRONMENT } from '../../../preview-environemnts'

const AURORA_HERO_CONTENT = `
<section class="aurora-hero">
  <span class="aurora-hero-badge">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21
        l-2.5-6.5L3 12l6.5-2.5Z" />
    </svg>

    Imagination without limits
  </span>

  <h1 class="aurora-hero-title">
    Enter a world of possibilities.
  </h1>

  <p class="aurora-hero-description">
    Beautiful experiences begin with a little imagination.
    Discover what lies beyond the expected.
  </p>

  <a class="aurora-hero-cta" href="/explore">
    Explore the experience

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

  <label class="aurora-hero-motion">
    <input type="checkbox" />
    <span>Pause animation</span>
  </label>
</section>
`

export const AURORA_HERO_HTML = `
<div class="aurora-hero-container">
  ${AURORA_HERO_CONTENT}
</div>
`

export const AURORA_HERO_CSS = `
.aurora-hero-container {
  width: 100%;

  container-name: aurora-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.aurora-hero {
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
  min-height: 440px;
  padding: clamp(40px, 8cqi, 100px) 24px;
  padding-bottom: max(72px, 8cqi);

  background: #0b0d1b;
  color: #ffffff;

  text-align: center;
}

/* Aurora light sources */

.aurora-hero::before,
.aurora-hero::after {
  content: '';

  position: absolute;
  z-index: -1;

  width: 90%;
  height: 120%;

  border-radius: 50%;

  opacity: 0.6;

  pointer-events: none;
}

.aurora-hero::before {
  top: -50%;
  left: -45%;

  background: radial-gradient(
    ellipse at center,
    #7c3aed 0%,
    rgba(124, 58, 237, 0.4) 35%,
    transparent 70%
  );

  animation:
    aurora-hero-purple 10s ease-in-out infinite alternate;
}

.aurora-hero::after {
  right: -45%;
  bottom: -50%;

  background: radial-gradient(
    ellipse at center,
    #0891b2 0%,
    rgba(8, 145, 178, 0.4) 35%,
    transparent 70%
  );

  animation:
    aurora-hero-cyan 13s ease-in-out infinite alternate;

  animation-delay: -4s;
}

/* Independent animations */

@keyframes aurora-hero-purple {
  from {
    transform:
      translate(0, 0)
      scale(1)
      rotate(0deg);
  }

  to {
    transform:
      translate(28%, 20%)
      scale(1.4)
      rotate(20deg);
  }
}

@keyframes aurora-hero-cyan {
  from {
    transform:
      translate(0, 0)
      scale(1.1)
      rotate(0deg);
  }

  to {
    transform:
      translate(-25%, -20%)
      scale(1.35)
      rotate(-25deg);
  }
}

/* Content */

.aurora-hero-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 7px 14px;

  background: rgba(255, 255, 255, 0.08);
  color: #ddd6fe;

  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;

  font-size: 0.75rem;
  font-weight: 500;
}

.aurora-hero-badge svg {
  flex-shrink: 0;
}

.aurora-hero-title {
  max-width: 820px;
  margin: 0;

  color: #ffffff;

  font-size: clamp(2rem, 6.5cqi, 4.75rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.aurora-hero-description {
  max-width: 540px;
  margin: 0;

  color: #cbd5e1;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

/* Glass CTA */

.aurora-hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  margin-top: 8px;
  padding: 12px 22px;

  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition:
    background 180ms ease,
    border-color 180ms ease;
}

.aurora-hero-cta:hover {
  background: rgba(255, 255, 255, 0.2);

  border-color: rgba(255, 255, 255, 0.6);
}

.aurora-hero-cta svg {
  flex-shrink: 0;

  transition: transform 180ms ease;
}

.aurora-hero-cta:hover svg {
  transform: translateX(4px);
}

/* Animation control */

.aurora-hero-motion {
  position: absolute;
  right: 16px;
  bottom: 16px;

  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 6px 10px;

  background: rgba(11, 13, 27, 0.75);
  color: #e2e8f0;

  border-radius: 5px;

  font-size: 0.6875rem;

  cursor: pointer;
}

.aurora-hero-motion input {
  margin: 0;

  accent-color: #a78bfa;

  cursor: pointer;
}

.aurora-hero:has(.aurora-hero-motion input:checked)::before,
.aurora-hero:has(.aurora-hero-motion input:checked)::after {
  animation-play-state: paused;
}

.aurora-hero a:focus-visible,
.aurora-hero input:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

/* Responsive layout */

@container aurora-hero (max-width: 480px) {
  .aurora-hero {
    min-height: 380px;
    gap: 20px;
    padding: 36px 18px 72px;
  }

  .aurora-hero-cta {
    box-sizing: border-box;
    width: 100%;
    max-width: 280px;
  }
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
  .aurora-hero::before,
  .aurora-hero::after {
    animation: none;
  }

  .aurora-hero-motion {
    display: none;
  }

  .aurora-hero-cta,
  .aurora-hero-cta svg {
    transition: none;
  }

  .aurora-hero-cta:hover svg {
    transform: none;
  }
}
`

const AURORA_HERO_PREVIEW_HTML = `
<div
  class="aurora-hero-container"
  (click)="preventNavigation($event)"
>
  ${AURORA_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-aurora-hero-preview',
  standalone: true,
  template: AURORA_HERO_PREVIEW_HTML,
  styles: [
    AURORA_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class AuroraHeroPreview {
  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }
}

export const AURORA_HERO_PRESET: ComponentPreset = {
  id: 'aurora-hero',
  name: 'Aurora Hero',
  description: 'An immersive hero section with independently animated aurora lights and translucent controls.',
  subcategoryIds: ['animated', 'styled'],

  html: AURORA_HERO_HTML,
  css: AURORA_HERO_CSS,
  previewComponent: AuroraHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 500,
  defaultPreviewEnvironmentId: DARK_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#0B0D1B' },
    { name: 'Title & CTA Text', hex: '#FFFFFF' },
    { name: 'Description', hex: '#CBD5E1' },
    { name: 'Purple Light', hex: '#7C3AED' },
    { name: 'Cyan Light', hex: '#0891B2' },
    { name: 'Badge Text', hex: '#DDD6FE' },
    { name: 'Badge Background', hex: '#FFFFFF14' },
    { name: 'CTA Background', hex: '#FFFFFF1A' },
    { name: 'CTA Border', hex: '#FFFFFF59' },
    { name: 'CTA Hover', hex: '#FFFFFF33' },
    { name: 'Accent', hex: '#A78BFA' }
  ]
}