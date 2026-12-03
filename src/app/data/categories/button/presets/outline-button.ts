import { Component } from '@angular/core'

export const OUTLINE_BUTTON_HTML = `
<button type="button" class="outline-button">
  Learn more
</button>
`

export const OUTLINE_BUTTON_CSS = `
.outline-button {
  padding: 11px 23px;
  background: transparent;
  color: #18181b;
  border: 1px solid #18181b;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}

.outline-button:hover {
  background: #f4f4f5;
}

.outline-button:active {
  background: #e4e4e7;
}

.outline-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

@Component({
    selector: 'app-outline-button-preview',
    template: OUTLINE_BUTTON_HTML,
    styles: [OUTLINE_BUTTON_CSS],
})
export class OutlineButtonPreview { }

export const OUTLINE_BUTTON_PRESET = {
    id: 'outline-button',
    name: 'Outline Button',
    description: 'A transparent button with a visible border.',
    subcategoryIds: ['essential'],
    html: OUTLINE_BUTTON_HTML,
    css: OUTLINE_BUTTON_CSS,
    previewComponent: OutlineButtonPreview
}