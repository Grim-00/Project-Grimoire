import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const SPLIT_HERO_ILLUSTRATION = `
<svg
  class="split-hero-illustration"
  viewBox="0 0 480 480"
  fill="none"
  aria-hidden="true"
>
  <rect
    x="2" y="2"
    width="476" height="476"
    rx="28"
    fill="#e0e7ff"
  />

  <circle cx="370" cy="102" r="88" fill="#c7d2fe" />
  <circle cx="94" cy="378" r="64" fill="#a5b4fc" />

  <rect
    x="70" y="96"
    width="348" height="296"
    rx="16"
    fill="#818cf8"
    opacity="0.22"
  />

  <rect
    x="50" y="76"
    width="348" height="296"
    rx="16"
    fill="#ffffff"
    stroke="#c7d2fe"
    stroke-width="2"
  />

  <path d="M50 118H398" stroke="#e4e4e7" stroke-width="2" />

  <circle cx="72" cy="97" r="5" fill="#a1a1aa" />
  <circle cx="90" cy="97" r="5" fill="#a1a1aa" />
  <circle cx="108" cy="97" r="5" fill="#a1a1aa" />

  <!-- Sidebar -->

  <rect
    x="68" y="138"
    width="72" height="214"
    rx="8"
    fill="#f4f4f5"
  />

  <rect x="80" y="152" width="48" height="24" rx="5" fill="#c7d2fe" />
  <rect x="80" y="190" width="48" height="8" rx="4" fill="#d4d4d8" />
  <rect x="80" y="214" width="48" height="8" rx="4" fill="#d4d4d8" />
  <rect x="80" y="238" width="48" height="8" rx="4" fill="#d4d4d8" />

  <!-- Main content -->

  <rect
    x="160" y="140"
    width="218" height="76"
    rx="8"
    fill="#e0e7ff"
  />

  <rect x="176" y="156" width="110" height="10" rx="4" fill="#818cf8" />
  <rect x="176" y="180" width="76" height="8" rx="4" fill="#a5b4fc" />

  <rect x="160" y="234" width="218" height="26" rx="6" fill="#f4f4f5" />
  <rect x="160" y="274" width="218" height="26" rx="6" fill="#f4f4f5" />
  <rect x="160" y="314" width="218" height="26" rx="6" fill="#f4f4f5" />

  <!-- Floating statistics card -->

  <rect
    x="302" y="290"
    width="146" height="114"
    rx="14"
    fill="#4f46e5"
  />

  <text
    x="322" y="320"
    fill="#e0e7ff"
    font-size="14"
    font-family="system-ui, sans-serif"
  >
    Growth
  </text>

  <path
    d="M324 376 350 350 374 364 422 330"
    stroke="#ffffff"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />

  <circle cx="422" cy="330" r="5" fill="#ffffff" />
</svg>
`

const SPLIT_HERO_CONTENT = `
<section class="split-hero">
  <div class="split-hero-content">
    <span class="split-hero-eyebrow">
      Built for creators
    </span>

    <h1 class="split-hero-title">
      Your ideas. Without limits.
    </h1>

    <p class="split-hero-description">
      Create beautiful experiences with powerful tools
      designed around you. Turn your next idea into
      something extraordinary.
    </p>

    <div class="split-hero-actions">
      <a class="split-hero-cta" href="/register">
        Start building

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
  </div>

  <div class="split-hero-visual">
    ${SPLIT_HERO_ILLUSTRATION}
  </div>
</section>
`

export const SPLIT_HERO_HTML = `
<div class="split-hero-container">
  ${SPLIT_HERO_CONTENT}
</div>
`

export const SPLIT_HERO_CSS = `
.split-hero-container {
  width: 100%;

  container-name: split-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.split-hero {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(24px, 5cqi, 64px);

  width: 100%;
  min-height: 400px;
  padding: clamp(24px, 6cqi, 80px);

  background: #fafafa;
  color: #18181b;
}

.split-hero-content {
  display: flex;
  flex-direction: column;
  gap: 20px;

  min-width: 0;
}

.split-hero-eyebrow {
  color: #4f46e5;

  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;

  text-transform: uppercase;
}

.split-hero-title {
  margin: 0;

  font-size: clamp(2rem, 5cqi, 4.25rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.split-hero-description {
  max-width: 480px;
  margin: 0;

  color: #71717a;

  font-size: clamp(0.875rem, 1.8cqi, 1.125rem);
  line-height: 1.7;
}

.split-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 6px;
}

.split-hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 20px;

  background: #18181b;
  color: #ffffff;

  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;

  transition: background 150ms ease;
}

.split-hero-cta:hover {
  background: #3f3f46;
}

.split-hero-cta svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.split-hero-cta:hover svg {
  transform: translateX(4px);
}

.split-hero-cta:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

.split-hero-visual {
  display: grid;
  place-items: center;

  min-width: 0;
}

.split-hero-illustration {
  display: block;

  width: 100%;
  max-width: 480px;
  height: auto;
}

@container split-hero (max-width: 640px) {
  .split-hero {
    grid-template-columns: minmax(0, 1fr);

    gap: 32px;
    padding: 36px 24px;
  }

  .split-hero-content {
    align-items: center;

    text-align: center;
  }

  .split-hero-actions {
    justify-content: center;
  }

  .split-hero-illustration {
    max-width: 360px;
  }
}

@container split-hero (max-width: 360px) {
  .split-hero {
    padding: 28px 16px;
  }

  .split-hero-content {
    gap: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-hero-cta,
  .split-hero-cta svg {
    transition: none;
  }

  .split-hero-cta:hover svg {
    transform: none;
  }
}
`

const SPLIT_HERO_PREVIEW_HTML = `
<div
  class="split-hero-container"
  (click)="$event.preventDefault()"
>
  ${SPLIT_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-split-hero-preview',
  standalone: true,
  template: SPLIT_HERO_PREVIEW_HTML,
  styles: [
    SPLIT_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class SplitHeroPreview {}

export const SPLIT_HERO_PRESET: ComponentPreset = {
  id: 'split-hero',
  name: 'Split Hero',
  description: 'A responsive two-column hero section with text content and a customizable illustration.',
  subcategoryIds: ['essential'],

  html: SPLIT_HERO_HTML,
  css: SPLIT_HERO_CSS,
  previewComponent: SplitHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 440,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FAFAFA' },
    { name: 'Title & CTA', hex: '#18181B' },
    { name: 'Description', hex: '#71717A' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Illustration Background', hex: '#E0E7FF' },
    { name: 'Illustration Surface', hex: '#FFFFFF' },
    { name: 'Illustration Accent', hex: '#A5B4FC' },
    { name: 'Illustration Details', hex: '#C7D2FE' },
    { name: 'CTA Hover', hex: '#3F3F46' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}