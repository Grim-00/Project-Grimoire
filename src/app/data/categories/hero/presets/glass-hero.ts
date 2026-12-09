import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import {
  AURORA_ENVIRONMENT,
  SUNSET_ENVIRONMENT
} from '../../../preview-environemnts'

const GLASS_HERO_CONTENT = `
<section class="glass-hero">
  <span class="glass-hero-badge">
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

    A different perspective
  </span>

  <h1 class="glass-hero-title">
    See beyond the ordinary.
  </h1>

  <p class="glass-hero-description">
    A seamless experience, crafted for the way you create.
    Discover a new perspective on digital experiences.
  </p>

  <a class="glass-hero-cta" href="/explore">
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
</section>
`

export const GLASS_HERO_HTML = `
<div class="glass-hero-container">
  ${GLASS_HERO_CONTENT}
</div>
`

export const GLASS_HERO_CSS = `
.glass-hero-container {
  box-sizing: border-box;

  width: 100%;

  container-name: glass-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.glass-hero {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;

  width: 100%;
  min-height: 360px;
  padding: clamp(32px, 7cqi, 96px);

  background: rgba(23, 21, 45, 0.8);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 20px;

  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);

  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);

  text-align: center;
}

.glass-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 7px 14px;

  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;

  font-size: 0.75rem;
  font-weight: 500;
}

.glass-hero-badge svg {
  flex-shrink: 0;
}

.glass-hero-title {
  max-width: 760px;
  margin: 0;

  color: #ffffff;

  font-size: clamp(2rem, 6.5cqi, 4.5rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.glass-hero-description {
  max-width: 520px;
  margin: 0;

  color: #e2e8f0;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

.glass-hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  margin-top: 8px;
  padding: 12px 20px;

  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;

  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition:
    background 180ms ease,
    border-color 180ms ease;
}

.glass-hero-cta svg {
  flex-shrink: 0;

  transition: transform 180ms ease;
}

.glass-hero-cta:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.6);
}

.glass-hero-cta:hover svg {
  transform: translateX(4px);
}

.glass-hero-cta:active {
  background: rgba(255, 255, 255, 0.3);
}

.glass-hero-cta:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 4px;
}

@container glass-hero (max-width: 480px) {
  .glass-hero {
    min-height: 320px;
    gap: 20px;
    padding: 32px 18px;

    border-radius: 14px;
  }

  .glass-hero-cta {
    box-sizing: border-box;
    width: 100%;
    max-width: 260px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .glass-hero-cta,
  .glass-hero-cta svg {
    transition: none;
  }

  .glass-hero-cta:hover svg {
    transform: none;
  }
}
`

const GLASS_HERO_PREVIEW_HTML = `
<div
  class="glass-hero-container"
  (click)="$event.preventDefault()"
>
  ${GLASS_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-glass-hero-preview',
  standalone: true,
  template: GLASS_HERO_PREVIEW_HTML,
  styles: [
    GLASS_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class GlassHeroPreview {}

export const GLASS_HERO_PRESET: ComponentPreset = {
  id: 'glass-hero',
  name: 'Glass Hero',
  description: 'A translucent hero section with glassmorphism, background blur and subtle luminous borders.',
  subcategoryIds: ['styled'],

  html: GLASS_HERO_HTML,
  css: GLASS_HERO_CSS,
  previewComponent: GlassHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 460,

  previewEnvironments: [
    AURORA_ENVIRONMENT,
    SUNSET_ENVIRONMENT
  ],

  defaultPreviewEnvironmentId: AURORA_ENVIRONMENT.id,

  previewColors: [
    { name: 'Glass Surface', hex: '#17152DCC' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Description', hex: '#E2E8F0' },
    { name: 'Glass Border', hex: '#FFFFFF59' },
    { name: 'Badge Background', hex: '#FFFFFF1A' },
    { name: 'Badge Border', hex: '#FFFFFF40' },
    { name: 'CTA Background', hex: '#FFFFFF26' },
    { name: 'CTA Hover', hex: '#FFFFFF40' },
    { name: 'Shadow', hex: '#00000033' }
  ]
}