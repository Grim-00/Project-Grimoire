import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { SAND_ENVIRONMENT } from '../../../preview-environemnts'

export const NEO_BRUTALIST_CARD_HTML = `
<article class="neo-brutalist-card">
  <div class="neo-brutalist-card-icon">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m13 2-9 12h7l-1 8 10-12h-7Z" />
    </svg>
  </div>

  <h3>Be bold.</h3>

  <p>
    Less ordinary. More personality.
    Make your ideas impossible to ignore.
  </p>

  <button type="button" class="neo-brutalist-card-button">
    Discover
    <span aria-hidden="true">→</span>
  </button>
</article>
`

export const NEO_BRUTALIST_CARD_CSS = `
.neo-brutalist-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: #facc15;
  color: #171717;

  border: 3px solid #171717;
  border-radius: 2px;

  box-shadow: 7px 7px 0 #171717;

  font-family: system-ui, sans-serif;
}

.neo-brutalist-card-icon {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  background: #ffffff;

  border: 2px solid #171717;
}

.neo-brutalist-card h3 {
  margin: 18px 0 8px;

  font-size: 1.75rem;
  font-weight: 900;
  letter-spacing: -1px;
  line-height: 1.2;
}

.neo-brutalist-card p {
  margin: 0 0 24px;

  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.6;
}

.neo-brutalist-card-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 10px 18px;

  background: #ffffff;
  color: #171717;

  border: 2px solid #171717;

  box-shadow: 4px 4px 0 #171717;

  font-family: inherit;
  font-weight: 800;

  cursor: pointer;

  transition:
    transform 100ms ease,
    box-shadow 100ms ease,
    background 100ms ease;
}

.neo-brutalist-card-button:hover {
  background: #fde047;

  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #171717;
}

.neo-brutalist-card-button:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 #171717;
}

.neo-brutalist-card-button:focus-visible {
  outline: 2px dashed #171717;
  outline-offset: 5px;
}

@media (prefers-reduced-motion: reduce) {
  .neo-brutalist-card-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-neo-brutalist-card-preview',
  template: NEO_BRUTALIST_CARD_HTML,
  styles: [
    NEO_BRUTALIST_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class NeoBrutalistCardPreview {}

export const NEO_BRUTALIST_CARD_PRESET: ComponentPreset = {
  id: 'neo-brutalist-card',
  name: 'Neo-brutalist Card',
  description: 'A bold card with thick borders, hard shadows and tactile interactions.',
  subcategoryIds: ['styled'],

  html: NEO_BRUTALIST_CARD_HTML,
  css: NEO_BRUTALIST_CARD_CSS,
  previewComponent: NeoBrutalistCardPreview,

  previewMinHeight: 390,
  defaultPreviewEnvironmentId: 'sand',

  previewEnvironments: [
    SAND_ENVIRONMENT
  ],

  previewColors: [
    { name: 'Background', hex: '#FACC15' },
    { name: 'Text & Border', hex: '#171717' },
    { name: 'Button Background', hex: '#FFFFFF' },
    { name: 'Button Hover', hex: '#FDE047' }
  ]
}