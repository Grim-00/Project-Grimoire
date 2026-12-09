import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const SAAS_HERO_ILLUSTRATION = `
<svg
  class="saas-hero-illustration"
  viewBox="0 0 800 440"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <!-- Window -->
  <rect width="800" height="440" rx="12" fill="#ffffff" />

  <path d="M0 44H800" stroke="#e4e4e7" />

  <circle cx="18" cy="22" r="5" fill="#a1a1aa" />
  <circle cx="34" cy="22" r="5" fill="#a1a1aa" />
  <circle cx="50" cy="22" r="5" fill="#a1a1aa" />

  <rect x="300" y="12" width="200" height="20" rx="5" fill="#f4f4f5" />

  <!-- Sidebar -->
  <rect x="0" y="45" width="176" height="395" fill="#fafafa" />
  <path d="M176 45V440" stroke="#e4e4e7" />

  <rect x="14" y="60" width="148" height="38" rx="6" fill="#eef2ff" />

  <g
    font-family="system-ui, sans-serif"
    font-size="13"
    font-weight="600"
    fill="#4338ca"
  >
    <text x="28" y="84">Workspace</text>
  </g>

  <g fill="#a1a1aa">
    <rect x="20" y="126" width="12" height="12" rx="3" />
    <rect x="20" y="164" width="12" height="12" rx="3" />
    <rect x="20" y="202" width="12" height="12" rx="3" />
    <rect x="20" y="240" width="12" height="12" rx="3" />
  </g>

  <g
    font-family="system-ui, sans-serif"
    font-size="12"
    fill="#71717a"
  >
    <text x="44" y="136">Overview</text>
    <text x="44" y="174">Projects</text>
    <text x="44" y="212">Analytics</text>
    <text x="44" y="250">Settings</text>
  </g>

  <!-- Dashboard -->
  <g font-family="system-ui, sans-serif">
    <text
      x="198" y="82"
      font-size="22"
      font-weight="700"
      fill="#18181b"
    >
      Overview
    </text>

    <text x="198" y="103" font-size="11" fill="#71717a">
      Here's what's happening with your business.
    </text>

    <!-- Statistics cards -->
    <g fill="#ffffff" stroke="#e4e4e7">
      <rect x="198" y="122" width="184" height="92" rx="8" />
      <rect x="394" y="122" width="184" height="92" rx="8" />
      <rect x="590" y="122" width="190" height="92" rx="8" />
    </g>

    <g font-size="12" fill="#71717a">
      <text x="212" y="145">Revenue</text>
      <text x="408" y="145">Customers</text>
      <text x="604" y="145">Growth</text>
    </g>

    <g font-size="24" font-weight="700" fill="#18181b">
      <text x="212" y="178">$24,800</text>
      <text x="408" y="178">1,482</text>
      <text x="604" y="178">18.4%</text>
    </g>

    <g font-size="10" fill="#15803d">
      <text x="212" y="198">+12.8% this month</text>
      <text x="408" y="198">+8.2% this month</text>
      <text x="604" y="198">Above target</text>
    </g>

    <!-- Chart -->
    <rect
      x="198" y="228"
      width="582" height="192"
      rx="8"
      fill="#ffffff"
      stroke="#e4e4e7"
    />

    <text x="216" y="254" font-size="13" font-weight="600" fill="#18181b">
      Performance
    </text>

    <g stroke="#e4e4e7" stroke-dasharray="4 4">
      <path d="M216 280H762" />
      <path d="M216 320H762" />
      <path d="M216 360H762" />
    </g>

    <path
      d="M216 374
        276 352
        336 363
        396 322
        456 337
        516 300
        576 318
        636 280
        696 293
        762 266
        V390H216Z"
      fill="#e0e7ff"
    />

    <path
      d="M216 374
        276 352
        336 363
        396 322
        456 337
        516 300
        576 318
        636 280
        696 293
        762 266"
      fill="none"
      stroke="#6366f1"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <g font-size="10" fill="#71717a">
      <text x="216" y="407">Mon</text>
      <text x="304" y="407">Tue</text>
      <text x="392" y="407">Wed</text>
      <text x="480" y="407">Thu</text>
      <text x="568" y="407">Fri</text>
      <text x="656" y="407">Sat</text>
      <text x="740" y="407">Sun</text>
    </g>
  </g>
</svg>
`

const SAAS_HERO_CONTENT = `
<section class="saas-hero">
  <div class="saas-hero-content">
    <a class="saas-hero-badge" href="/changelog">
      <span class="saas-hero-badge-dot"></span>
      What's new — Version 2.0

      <svg width="14" height="14" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"
        aria-hidden="true">
        <path d="M5 19 19 5M7 5h12v12" />
      </svg>
    </a>

    <h1 class="saas-hero-title">
      Your entire workflow.
      <span>In one place.</span>
    </h1>

    <p class="saas-hero-description">
      Manage projects, collaborate with your team and get
      more done with a workspace built for modern teams.
    </p>

    <div class="saas-hero-actions">
      <a class="saas-hero-primary" href="/register">
        Start your free trial
      </a>

      <a class="saas-hero-secondary" href="/features">
        Learn more
      </a>
    </div>

    <p class="saas-hero-note">
      No credit card required. Cancel anytime.
    </p>
  </div>

  <div class="saas-hero-visual">
    <div class="saas-hero-window">
      ${SAAS_HERO_ILLUSTRATION}
    </div>
  </div>
</section>
`

export const SAAS_HERO_HTML = `
<div class="saas-hero-container">
  ${SAAS_HERO_CONTENT}
</div>
`

export const SAAS_HERO_CSS = `
.saas-hero-container {
  width: 100%;

  container-name: saas-hero;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.saas-hero {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;

  width: 100%;
  padding: clamp(36px, 7cqi, 96px) 24px 0;

  background: radial-gradient(
    ellipse at 50% 100%,
    #e0e7ff,
    #fafafa 65%
  );

  color: #18181b;

  overflow: hidden;
}

.saas-hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  width: 100%;
  max-width: 820px;

  text-align: center;
}

/* Release badge */

.saas-hero-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;

  padding: 6px 12px;

  background: #eef2ff;
  color: #4338ca;

  border: 1px solid #c7d2fe;
  border-radius: 999px;

  font-size: 0.75rem;
  font-weight: 600;

  text-decoration: none;

  transition: background 150ms ease;
}

.saas-hero-badge:hover {
  background: #e0e7ff;
}

.saas-hero-badge-dot {
  flex-shrink: 0;

  width: 7px;
  height: 7px;

  background: #6366f1;
  border-radius: 50%;
}

.saas-hero-title {
  margin: 0;

  font-size: clamp(2rem, 6cqi, 4.5rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;

  overflow-wrap: anywhere;
}

.saas-hero-title span {
  color: #4f46e5;
}

.saas-hero-description {
  max-width: 560px;
  margin: 0;

  color: #52525b;

  font-size: clamp(0.875rem, 2cqi, 1.125rem);
  line-height: 1.7;
}

/* Actions */

.saas-hero-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 6px;
}

.saas-hero-primary,
.saas-hero-secondary {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;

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

.saas-hero-primary {
  background: #4f46e5;
  color: #ffffff;
}

.saas-hero-primary:hover {
  background: #4338ca;
}

.saas-hero-secondary {
  background: #ffffff;
  color: #18181b;

  border-color: #d4d4d8;
}

.saas-hero-secondary:hover {
  background: #f4f4f5;
  border-color: #a1a1aa;
}

.saas-hero-note {
  margin: -4px 0 0;

  color: #71717a;

  font-size: 0.75rem;
  line-height: 1.5;
}

/* Software preview */

.saas-hero-visual {
  width: 100%;
  max-width: 1000px;
}

.saas-hero-window {
  overflow: hidden;

  background: #ffffff;

  border: 1px solid #d4d4d8;
  border-bottom: none;
  border-radius: 12px 12px 0 0;

  box-shadow: 0 0 48px rgba(79, 70, 229, 0.15);
}

.saas-hero-illustration {
  display: block;

  width: 100%;
  height: auto;
}

.saas-hero a:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 4px;
}

/* Responsive layout */

@container saas-hero (max-width: 480px) {
  .saas-hero {
    gap: 32px;
    padding: 36px 16px 0;
  }

  .saas-hero-content {
    gap: 16px;
  }

  .saas-hero-actions {
    flex-direction: column;

    width: 100%;
    max-width: 280px;
  }

  .saas-hero-window {
    border-radius: 8px 8px 0 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .saas-hero a {
    transition: none;
  }
}
`

const SAAS_HERO_PREVIEW_HTML = `
<div
  class="saas-hero-container"
  (click)="$event.preventDefault()"
>
  ${SAAS_HERO_CONTENT}
</div>
`

@Component({
  selector: 'app-saas-hero-preview',
  standalone: true,
  template: SAAS_HERO_PREVIEW_HTML,
  styles: [
    SAAS_HERO_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class SaasHeroPreview {}

export const SAAS_HERO_PRESET: ComponentPreset = {
  id: 'saas-hero',
  name: 'SaaS Hero',
  description: 'A software landing hero with a release badge, dual calls to action and an integrated dashboard illustration.',
  subcategoryIds: ['showcase'],

  html: SAAS_HERO_HTML,
  css: SAAS_HERO_CSS,
  previewComponent: SaasHeroPreview,

  previewLayout: 'wide',
  previewMinHeight: 600,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FAFAFA' },
    { name: 'Ambient Gradient', hex: '#E0E7FF' },
    { name: 'Title', hex: '#18181B' },
    { name: 'Description', hex: '#52525B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Accent Hover', hex: '#4338CA' },
    { name: 'Surface', hex: '#FFFFFF' },
    { name: 'Badge Background', hex: '#EEF2FF' },
    { name: 'Badge Border', hex: '#C7D2FE' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Chart Line', hex: '#6366F1' },
    { name: 'Positive Metric', hex: '#15803D' }
  ]
}