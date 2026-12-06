import { Component } from '@angular/core'
import { ComponentPreset } from '../../../../models/components/component-preset'

export const LINK_BUTTON_HTML = `
<button type="button" class="link-button">
  Read documentation
</button>
`

export const LINK_BUTTON_CSS = `
.link-button {
  padding: 12px 24px;
  background: transparent;
  color: #18181b;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
  transition: color 150ms ease;
}

.link-button:hover {
  color: #52525b;
}

.link-button:active {
  color: #71717a;
}

.link-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

@Component({
  selector: 'app-link-button-preview',
  template: LINK_BUTTON_HTML,
  styles: [LINK_BUTTON_CSS],
})
export class LinkButtonPreview { }

export const LINK_BUTTON_PRESET: ComponentPreset = {
  id: 'link-button',
  name: 'Link Button',
  description: 'A button styled as a text link.',
  subcategoryIds: ['essential'],
  html: LINK_BUTTON_HTML,
  css: LINK_BUTTON_CSS,
  previewComponent: LinkButtonPreview,
  defaultPreviewEnvironmentId: 'light',
  previewColors: [
    { name: 'Text', hex: '#18181B' },
    { name: 'Hover', hex: '#52525B' },
    { name: 'Active & Focus', hex: '#71717A' }
  ]
}