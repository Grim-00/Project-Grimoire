import { Component } from "@angular/core"

export const SECONDARY_BUTTON_HTML = `
<button type="button" class="secondary-button">
  Learn more
</button>
`

export const SECONDARY_BUTTON_CSS = `
.secondary-button {
  padding: 12px 24px;
  background: #e4e4e7;
  color: #18181b;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}

.secondary-button:hover {
  background: #d4d4d8;
}

.secondary-button:active {
  background: #c4c4ca;
}

.secondary-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

@Component({
    selector: 'app-secondary-button-preview',
    template: SECONDARY_BUTTON_HTML,
    styles: [SECONDARY_BUTTON_CSS],
})
export class SecondaryButtonPreview { }

export const SECONDARY_BUTTON_PRESET = {
    id: 'secondary-button',
    name: 'Secondary Button',
    description: 'A neutral button for secondary actions.',
    subcategoryIds: ['essential'],
    html: SECONDARY_BUTTON_HTML,
    css: SECONDARY_BUTTON_CSS,
    previewComponent: SecondaryButtonPreview,
    previewColors: [
        { name: 'Background', hex: '#E4E4E7' },
        { name: 'Text', hex: '#18181B' },
        { name: 'Hover', hex: '#D4D4D8' },
        { name: 'Active', hex: '#C4C4CA' },
        { name: 'Focus', hex: '#71717A' }
    ]
}