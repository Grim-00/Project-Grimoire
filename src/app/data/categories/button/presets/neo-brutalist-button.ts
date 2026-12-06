import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const NEO_BRUTALIST_BUTTON_HTML = `
<button type="button" class="neo-brutalist-button">
  Let's go!
</button>
`

export const NEO_BRUTALIST_BUTTON_CSS = `
.neo-brutalist-button {
  padding: 12px 24px;

  background: #facc15;
  color: #171717;

  font-weight: 700;

  border: 2px solid #171717;
  border-radius: 2px;

  box-shadow: 5px 5px 0 #171717;

  cursor: pointer;

  transition: transform 120ms ease,
              box-shadow 120ms ease,
              background 120ms ease;
}

.neo-brutalist-button:hover {
  background: #fde047;

  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 #171717;
}

.neo-brutalist-button:active {
  transform: translate(5px, 5px);
  box-shadow: 0 0 0 #171717;
}

.neo-brutalist-button:focus-visible {
  outline: 2px solid #171717;
  outline-offset: 5px;
}

@media (prefers-reduced-motion: reduce) {
  .neo-brutalist-button {
    transition: none;
  }
}
`

@Component({
  selector: 'app-neo-brutalist-button-preview',
  template: NEO_BRUTALIST_BUTTON_HTML,
  styles: [NEO_BRUTALIST_BUTTON_CSS],
})
export class NeoBrutalistButtonPreview {}

export const NEO_BRUTALIST_BUTTON_PRESET: ComponentPreset = {
  id: 'neo-brutalist-button',
  name: 'Neo-brutalist Button',
  description: 'A bold button with thick borders and solid shadows.',
  subcategoryIds: ['styled'],
  html: NEO_BRUTALIST_BUTTON_HTML,
  css: NEO_BRUTALIST_BUTTON_CSS,
  previewComponent: NeoBrutalistButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#FACC15' },
    { name: 'Text, Border & Shadow', hex: '#171717' },
    { name: 'Hover', hex: '#FDE047' },
    { name: 'Focus', hex: '#171717' }
  ]
}