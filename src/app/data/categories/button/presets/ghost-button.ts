import { Component } from '@angular/core'

export const GHOST_BUTTON_HTML = `
<button type="button" class="ghost-button">
  Cancel
</button>
`

export const GHOST_BUTTON_CSS = `
.ghost-button {
  padding: 12px 24px;
  background: transparent;
  color: #18181b;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}

.ghost-button:hover {
  background: #e4e4e7;
}

.ghost-button:active {
  background: #d4d4d8;
}

.ghost-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

@Component({
    selector: 'app-ghost-button-preview',
    template: GHOST_BUTTON_HTML,
    styles: [GHOST_BUTTON_CSS],
})
export class GhostButtonPreview { }

export const GHOST_BUTTON_PRESET = {
    id: 'ghost-button',
    name: 'Ghost Button',
    description: 'A minimal button with a subtle hover effect.',
    subcategoryIds: ['essential'],
    html: GHOST_BUTTON_HTML,
    css: GHOST_BUTTON_CSS,
    previewComponent: GhostButtonPreview
}