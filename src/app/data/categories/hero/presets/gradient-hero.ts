import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const GRADIENT_HERO_CONTENT = `
<section class="gradient-hero">
  <span class="gradient-hero-eyebrow">
    The next generation
  </span>

  <h1 class="gradient-hero-title">
    Everything starts with an idea.
  </h1>

  <p class="gradient-hero-description">
    Transform your imagination into extraordinary
    digital experiences. Build something that makes
    a difference.
  </p>

  <div class="gradient-hero-actions">
    <a class="gradient-hero-primary" href="/register">
      Get started
    </a>

    <a class="gradient-hero-secondary" href="/explore">
      Explore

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
  </div>
</section>
`

export const GRADIENT_HERO_HTML = `
<div class="gradient-hero-container">
  ${GRADIENT_HERO_CONTENT}
</div>
`

export const GRADIENT_HERO_CSS = `
.gradient-hero-container {
  width: 100%;

  container-name: gradient-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.gradient-hero {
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
  min-height: 380px;
  padding: clamp(40px, 8cqi, 100px) 24px;

  background: linear-gradient(
    135deg,
    #4f46e5,
    #be185d
  );

  color: #ffffff;

  text-align: center;
}

/* Decorative shapes */

.gradient-hero::before,
.gradient-hero::after {
  content: '';

  position: absolute;
  z-index: -1;

  aspect-ratio: 1;

  background: rgba(255, 255, 255, 0.08);

  border-radius: 50%;

  pointer-events: none;
}

.gradient-hero::before {
  top: -50%;
  right: -15%;

  width: clamp(240px, 60cqi, 720px);
}

.gradient-hero::after {
  bottom: -55%;
  left: -20%;

  width: clamp(220px, 55cqi, 640px);
}

/* Content */

.gradient-hero-eyebrow {
  color: #fce7f3;

  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 2px;

  text-transform: uppercase;
}

.gradient-hero-title {
  max-width: 820px;
  margin: 0;

  font-size: clamp(2rem, 6.5cqi, 4.75rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.gradient-hero-description {
  max-width: 540px;
  margin: 0;

  color: #ffffff;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

.gradient-hero-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 8px;
}

.gradient-hero-primary,
.gradient-hero-secondary {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 22px;

  border: 1px solid transparent;
  border-radius: 7px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition:
    background 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}

/* Primary CTA */

.gradient-hero-primary {
  background: #ffffff;
  color: #4338ca;

  border-color: #ffffff;
}

.gradient-hero-primary:hover {
  background: #e0e7ff;
  border-color: #e0e7ff;

  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.gradient-hero-primary:active {
  background: #c7d2fe;
  border-color: #c7d2fe;
}

/* Secondary CTA */

.gradient-hero-secondary {
  background: transparent;
  color: #ffffff;

  border-color: rgba(255, 255, 255, 0.5);
}

.gradient-hero-secondary:hover {
  background: rgba(255, 255, 255, 0.12);

  border-color: #ffffff;
}

.gradient-hero-secondary svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.gradient-hero-secondary:hover svg {
  transform: translateX(4px);
}

.gradient-hero a:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

@container gradient-hero (max-width: 480px) {
  .gradient-hero {
    gap: 20px;
    padding: 40px 18px;
  }

  .gradient-hero-eyebrow {
    letter-spacing: 1.5px;
  }

  .gradient-hero-actions {
    flex-direction: column;

    width: 100%;
    max-width: 280px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gradient-hero a,
  .gradient-hero-secondary svg {
    transition: none;
  }

  .gradient-hero-secondary:hover svg {
    transform: none;
  }
}
`

const GRADIENT_HERO_PREVIEW_HTML = `
<div
  class="gradient-hero-container"
  (click)="$event.preventDefault()"
>
  ${GRADIENT_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-gradient-hero-preview',
  standalone: true,
  template: GRADIENT_HERO_PREVIEW_HTML,
  styles: [
    GRADIENT_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class GradientHeroPreview {}

export const GRADIENT_HERO_PRESET: ComponentPreset = {
  id: 'gradient-hero',
  name: 'Gradient Hero',
  description: 'A vibrant gradient hero section with decorative shapes and contrasting call-to-action links.',
  subcategoryIds: ['styled'],

  html: GRADIENT_HERO_HTML,
  css: GRADIENT_HERO_CSS,
  previewComponent: GradientHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 440,

  previewColors: [
    { name: 'Gradient Start', hex: '#4F46E5' },
    { name: 'Gradient End', hex: '#BE185D' },
    { name: 'Text & Primary Background', hex: '#FFFFFF' },
    { name: 'Eyebrow', hex: '#FCE7F3' },
    { name: 'Primary Text', hex: '#4338CA' },
    { name: 'Primary Hover', hex: '#E0E7FF' },
    { name: 'Primary Active', hex: '#C7D2FE' },
    { name: 'Secondary Border', hex: '#FFFFFF80' },
    { name: 'Secondary Hover', hex: '#FFFFFF1F' },
    { name: 'Decorations', hex: '#FFFFFF14' }
  ]
}