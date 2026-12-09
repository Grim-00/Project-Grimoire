import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const CENTERED_HERO_CONTENT = `
<section class="centered-hero">
  <div class="centered-hero-badge">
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

    Introducing our new platform
  </div>

  <h1 class="centered-hero-title">
    Build something great.
  </h1>

  <p class="centered-hero-description">
    Everything you need to bring your ideas to life.
    Simple, powerful and designed for everyone.
  </p>

  <div class="centered-hero-actions">
    <a class="centered-hero-primary" href="/register">
      Get started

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

    <a class="centered-hero-secondary" href="/features">
      Learn more
    </a>
  </div>
</section>
`

export const CENTERED_HERO_HTML = `
<div class="centered-hero-container">
  ${CENTERED_HERO_CONTENT}
</div>
`

export const CENTERED_HERO_CSS = `
.centered-hero-container {
  width: 100%;

  container-name: centered-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.centered-hero {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;

  width: 100%;
  min-height: 360px;
  padding: clamp(40px, 8cqi, 100px) 24px;

  background: #ffffff;
  color: #18181b;

  text-align: center;
}

.centered-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  max-width: 100%;
  padding: 6px 12px;

  background: #f4f4f5;
  color: #52525b;

  border: 1px solid #e4e4e7;
  border-radius: 999px;

  font-size: 0.75rem;
  font-weight: 500;
}

.centered-hero-badge svg {
  flex-shrink: 0;
}

.centered-hero-title {
  max-width: 800px;
  margin: 0;

  font-size: clamp(2rem, 6cqi, 4.5rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.centered-hero-description {
  max-width: 560px;
  margin: 0;

  color: #71717a;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

.centered-hero-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 8px;
}

.centered-hero-primary,
.centered-hero-secondary {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 20px;

  border: 1px solid transparent;
  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.centered-hero-primary {
  background: #18181b;
  color: #ffffff;
}

.centered-hero-primary:hover {
  background: #3f3f46;
}

.centered-hero-primary svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.centered-hero-primary:hover svg {
  transform: translateX(3px);
}

.centered-hero-secondary {
  background: #ffffff;
  color: #18181b;

  border-color: #d4d4d8;
}

.centered-hero-secondary:hover {
  background: #f4f4f5;
  border-color: #a1a1aa;
}

.centered-hero a:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

@container centered-hero (max-width: 480px) {
  .centered-hero {
    gap: 18px;
    padding: 40px 18px;
  }

  .centered-hero-actions {
    width: 100%;
    max-width: 280px;

    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .centered-hero a,
  .centered-hero-primary svg {
    transition: none;
  }

  .centered-hero-primary:hover svg {
    transform: none;
  }
}
`

const CENTERED_HERO_PREVIEW_HTML = `
<div
  class="centered-hero-container"
  (click)="$event.preventDefault()"
>
  ${CENTERED_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-centered-hero-preview',
  standalone: true,
  template: CENTERED_HERO_PREVIEW_HTML,
  styles: [
    CENTERED_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class CenteredHeroPreview {}

export const CENTERED_HERO_PRESET: ComponentPreset = {
  id: 'centered-hero',
  name: 'Centered Hero',
  description: 'A clean centered hero section with an introductory badge and two call-to-action links.',
  subcategoryIds: ['essential'],

  html: CENTERED_HERO_HTML,
  css: CENTERED_HERO_CSS,
  previewComponent: CenteredHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 420,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Title & Primary CTA', hex: '#18181B' },
    { name: 'Description', hex: '#71717A' },
    { name: 'Badge Background', hex: '#F4F4F5' },
    { name: 'Badge Text', hex: '#52525B' },
    { name: 'Badge Border', hex: '#E4E4E7' },
    { name: 'Secondary Border', hex: '#D4D4D8' },
    { name: 'Primary Hover', hex: '#3F3F46' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}