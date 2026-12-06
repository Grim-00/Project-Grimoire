import { Component } from '@angular/core'

export const DESTRUCTIVE_BUTTON_HTML = `
<button type="button" class="destructive-button">
  Delete account
</button>
`

export const DESTRUCTIVE_BUTTON_CSS = `
.destructive-button {
  padding: 12px 24px;
  background: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}

.destructive-button:hover {
  background: #b91c1c;
}

.destructive-button:active {
  background: #991b1b;
}

.destructive-button:focus-visible {
  outline: 2px solid #dc2626;
  outline-offset: 3px;
}
`

@Component({
  selector: 'app-destructive-button-preview',
  template: DESTRUCTIVE_BUTTON_HTML,
  styles: [DESTRUCTIVE_BUTTON_CSS],
})
export class DestructiveButtonPreview { }

export const DESTRUCTIVE_BUTTON_PRESET = {
  id: 'destructive-button',
  name: 'Destructive Button',
  description: 'A button designed for destructive actions.',
  subcategoryIds: ['essential'],
  html: DESTRUCTIVE_BUTTON_HTML,
  css: DESTRUCTIVE_BUTTON_CSS,
  previewComponent: DestructiveButtonPreview,
  previewColors: [
    { name: 'Background', hex: '#DC2626' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Hover', hex: '#B91C1C' },
    { name: 'Active', hex: '#991B1B' },
    { name: 'Focus', hex: '#DC2626' }
  ]
}