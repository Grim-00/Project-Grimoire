import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const ANIMATED_BORDER_CARD_HTML = `
<article class="animated-border-card">
  <div class="animated-border-card-content">
    <div class="animated-border-card-icon">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" />
      </svg>
    </div>

    <h3>Unlock potential.</h3>

    <p>
      A new generation of interfaces.
      Designed to stand out.
    </p>

    <button type="button" class="animated-border-card-button">
      Explore more
      <span aria-hidden="true">→</span>
    </button>
  </div>
</article>
`

export const ANIMATED_BORDER_CARD_CSS = `
.animated-border-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 2px;

  background: #3f3f46;

  border-radius: 14px;

  font-family: system-ui, sans-serif;
}

.animated-border-card::before {
  content: '';

  position: absolute;
  inset: -100%;

  background: conic-gradient(
    transparent 0deg,
    transparent 90deg,
    #818cf8 130deg,
    #22d3ee 180deg,
    #c084fc 230deg,
    transparent 280deg
  );

  animation: animated-card-border-spin 4s linear infinite;
  animation-play-state: paused;

  z-index: -1;
}

.animated-border-card:hover::before,
.animated-border-card:focus-within::before {
  animation-play-state: running;
}

.animated-border-card-content {
  position: relative;

  padding: 24px;

  background: #18181b;
  color: #ffffff;

  border-radius: 12px;
}

.animated-border-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #312e81;
  color: #a5b4fc;

  border-radius: 10px;
}

.animated-border-card h3 {
  margin: 18px 0 8px;

  font-size: 1.25rem;
  font-weight: 600;
}

.animated-border-card p {
  margin: 0 0 22px;

  color: #a1a1aa;
  font-size: 0.875rem;
  line-height: 1.6;
}

.animated-border-card-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 10px 16px;

  background: #27272a;
  color: #a5b4fc;

  border: 1px solid #3f3f46;
  border-radius: 6px;

  font-family: inherit;
  font-weight: 500;

  cursor: pointer;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.animated-border-card-button:hover {
  background: #3f3f46;
  border-color: #818cf8;
}

.animated-border-card-button:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 3px;
}

@keyframes animated-card-border-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animated-border-card::before {
    animation: none;
  }

  .animated-border-card-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-animated-border-card-preview',
  template: ANIMATED_BORDER_CARD_HTML,
  styles: [
    ANIMATED_BORDER_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class AnimatedBorderCardPreview {}

export const ANIMATED_BORDER_CARD_PRESET: ComponentPreset = {
  id: 'animated-border-card',
  name: 'Animated Border Card',
  description: 'A dark card with a rotating luminous gradient border.',
  subcategoryIds: ['animated', 'styled'],

  html: ANIMATED_BORDER_CARD_HTML,
  css: ANIMATED_BORDER_CARD_CSS,
  previewComponent: AnimatedBorderCardPreview,

  previewMinHeight: 370,
  defaultPreviewEnvironmentId: 'dark',

  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Muted Text', hex: '#A1A1AA' },
    { name: 'Border Indigo', hex: '#818CF8' },
    { name: 'Border Cyan', hex: '#22D3EE' },
    { name: 'Border Purple', hex: '#C084FC' }
  ]
}