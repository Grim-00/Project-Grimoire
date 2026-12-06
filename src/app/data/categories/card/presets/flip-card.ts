import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const FLIP_CARD_HTML = `
<label class="flip-card">
  <input
    type="checkbox"
    class="flip-card-toggle"
    aria-label="Show reverse side of card"
  />

  <span class="flip-card-inner">
    <span class="flip-card-face flip-card-front">
      <span class="flip-card-icon">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M20 11a8 8 0 1 0-2 7" />
          <path d="M20 4v7h-7" />
        </svg>
      </span>

      <span class="flip-card-title">
        Discover more.
      </span>

      <span class="flip-card-description">
        Every story has another side.
      </span>

      <span class="flip-card-hint">
        Click to flip
      </span>
    </span>

    <span class="flip-card-face flip-card-back">
      <span class="flip-card-title">
        A new perspective.
      </span>

      <span class="flip-card-description">
        Sometimes all you need is to look
        at things from a different angle.
      </span>

      <span class="flip-card-hint">
        Click to return
      </span>
    </span>
  </span>
</label>
`

export const FLIP_CARD_CSS = `
.flip-card {
  position: relative;

  display: block;

  width: 100%;
  max-width: 300px;

  perspective: 1000px;

  font-family: system-ui, sans-serif;

  cursor: pointer;
}

.flip-card-toggle {
  position: absolute;

  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;

  overflow: hidden;
  clip-path: inset(50%);

  border: 0;
  white-space: nowrap;
}

.flip-card-inner {
  position: relative;

  display: grid;

  width: 100%;

  transform-style: preserve-3d;

  transition: transform 600ms ease;
}

.flip-card-toggle:checked + .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-toggle:focus-visible + .flip-card-inner {
  outline: 2px solid #6366f1;
  outline-offset: 5px;
  border-radius: 12px;
}

.flip-card-face {
  box-sizing: border-box;

  grid-area: 1 / 1;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  min-height: 250px;
  padding: 24px;

  border-radius: 12px;

  text-align: center;

  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.flip-card-front {
  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
}

.flip-card-back {
  background: #4f46e5;
  color: #ffffff;

  transform: rotateY(180deg);
}

.flip-card-icon {
  display: grid;
  place-items: center;

  width: 48px;
  height: 48px;

  background: #e0e7ff;
  color: #4f46e5;

  border-radius: 50%;
}

.flip-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}

.flip-card-description {
  color: #71717a;

  font-size: 0.875rem;
  line-height: 1.6;
}

.flip-card-back .flip-card-description {
  color: #e0e7ff;
}

.flip-card-hint {
  margin-top: 12px;

  color: #4f46e5;

  font-size: 0.75rem;
  font-weight: 600;
}

.flip-card-back .flip-card-hint {
  color: #ffffff;
}

@media (prefers-reduced-motion: reduce) {
  .flip-card-inner {
    transition: none;
  }

  .flip-card-toggle:checked + .flip-card-inner,
  .flip-card-back {
    transform: none;
  }

  .flip-card-back {
    display: none;
  }

  .flip-card-toggle:checked + .flip-card-inner .flip-card-front {
    display: none;
  }

  .flip-card-toggle:checked + .flip-card-inner .flip-card-back {
    display: flex;
  }
}
`

@Component({
  selector: 'app-flip-card-preview',
  template: FLIP_CARD_HTML,
  styles: [
    FLIP_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class FlipCardPreview {}

export const FLIP_CARD_PRESET: ComponentPreset = {
  id: 'flip-card',
  name: 'Flip Card',
  description: 'A double-sided card with an interactive 3D flip animation.',
  subcategoryIds: ['animated'],

  html: FLIP_CARD_HTML,
  css: FLIP_CARD_CSS,
  previewComponent: FlipCardPreview,

  previewMinHeight: 360,

  previewColors: [
    { name: 'Front Background', hex: '#FFFFFF' },
    { name: 'Front Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Back Background', hex: '#4F46E5' },
    { name: 'Accent Background', hex: '#E0E7FF' }
  ]
}