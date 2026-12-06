import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

const SPOTLIGHT_CARD_CONTENT = `
  <div class="spotlight-card-content">
    <div class="spotlight-card-icon">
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
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.42 1.42" />
        <path d="m17.65 17.65 1.42 1.42" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.35 17.65-1.42 1.42" />
        <path d="m19.07 4.93-1.42 1.42" />
      </svg>
    </div>

    <h3>Follow the light.</h3>

    <p>
      An interface that reacts to you.
      Discover a more immersive experience.
    </p>

    <button type="button" class="spotlight-card-button">
      Discover more
      <span aria-hidden="true">→</span>
    </button>
  </div>
`

export const SPOTLIGHT_CARD_HTML =
  '<article class="spotlight-card">' +
  SPOTLIGHT_CARD_CONTENT +
  '</article>'

const SPOTLIGHT_CARD_PREVIEW_HTML =
  `<article
    class="spotlight-card"
    (pointermove)="moveSpotlight($event)"
  >` +
  SPOTLIGHT_CARD_CONTENT +
  '</article>'

export const SPOTLIGHT_CARD_CSS = `
.spotlight-card {
  --spotlight-x: 50%;
  --spotlight-y: 50%;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: #18181b;
  color: #ffffff;

  border: 1px solid #3f3f46;
  border-radius: 14px;

  font-family: system-ui, sans-serif;
}

.spotlight-card::before {
  content: '';

  position: absolute;
  inset: 0;

  background: radial-gradient(
    circle 220px at var(--spotlight-x) var(--spotlight-y),
    rgba(129, 140, 248, 0.28),
    transparent 80%
  );

  opacity: 0;

  pointer-events: none;

  transition: opacity 250ms ease;

  z-index: 0;
}

.spotlight-card:hover::before,
.spotlight-card:focus-within::before {
  opacity: 1;
}

.spotlight-card:not(:hover):focus-within::before {
  background: radial-gradient(
    circle 220px at center,
    rgba(129, 140, 248, 0.28),
    transparent 80%
  );
}

.spotlight-card-content {
  position: relative;
  z-index: 1;
}

.spotlight-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: rgba(129, 140, 248, 0.12);
  color: #a5b4fc;

  border: 1px solid rgba(129, 140, 248, 0.25);
  border-radius: 10px;
}

.spotlight-card h3 {
  margin: 18px 0 8px;

  font-size: 1.25rem;
  font-weight: 600;
}

.spotlight-card p {
  margin: 0 0 22px;

  color: #d4d4d8;
  font-size: 0.875rem;
  line-height: 1.6;
}

.spotlight-card-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 0;

  background: transparent;
  color: #a5b4fc;

  border: none;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  cursor: pointer;

  transition: color 150ms ease;
}

.spotlight-card-button:hover {
  color: #ffffff;
}

.spotlight-card-button:focus-visible {
  outline: 2px solid #a5b4fc;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .spotlight-card::before {
    background: radial-gradient(
      circle 220px at center,
      rgba(129, 140, 248, 0.28),
      transparent 80%
    );

    transition: none;
  }

  .spotlight-card-button {
    transition: none;
  }
}
`

export const SPOTLIGHT_CARD_JS = `
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('pointermove', event => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left - card.clientLeft;
    const y = event.clientY - rect.top - card.clientTop;

    card.style.setProperty('--spotlight-x', x + 'px');
    card.style.setProperty('--spotlight-y', y + 'px');
  });
});
`

@Component({
  selector: 'app-spotlight-card-preview',
  standalone: true,
  template: SPOTLIGHT_CARD_PREVIEW_HTML,
  styles: [
    SPOTLIGHT_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class SpotlightCardPreview {

  protected moveSpotlight(event: PointerEvent): void {
    const card = event.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()

    const x = event.clientX - rect.left - card.clientLeft
    const y = event.clientY - rect.top - card.clientTop

    card.style.setProperty('--spotlight-x', `${x}px`)
    card.style.setProperty('--spotlight-y', `${y}px`)
  }
}

export const SPOTLIGHT_CARD_PRESET: ComponentPreset = {
  id: 'spotlight-card',
  name: 'Spotlight Card',
  description: 'An interactive card with a radial light that follows the cursor.',
  subcategoryIds: ['animated'],

  html: SPOTLIGHT_CARD_HTML,
  css: SPOTLIGHT_CARD_CSS,
  javascript: SPOTLIGHT_CARD_JS,
  previewComponent: SpotlightCardPreview,

  previewMinHeight: 370,
  defaultPreviewEnvironmentId: 'dark',

  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Muted Text', hex: '#D4D4D8' },
    { name: 'Border', hex: '#3F3F46' },
    { name: 'Spotlight', hex: '#818CF847' },
    { name: 'Accent', hex: '#A5B4FC' }
  ]
}