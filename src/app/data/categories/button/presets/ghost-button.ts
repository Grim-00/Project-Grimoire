import { Component } from '@angular/core'
import { ComponentPreset } from '../../../../models/components/component-preset'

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

const GHOST_BUTTON_PREVIEW_CSS = `
:host-context([data-preview-environment="dark"]) .ghost-button {
  color: #ffffff;
  border-color: #ffffff;
}

:host-context([data-preview-environment="dark"]) .ghost-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

:host-context([data-preview-environment="dark"]) .ghost-button:active {
  background: rgba(255, 255, 255, 0.2);
}
`

@Component({
    selector: 'app-ghost-button-preview',
    template: GHOST_BUTTON_HTML,
    styles: [GHOST_BUTTON_CSS, GHOST_BUTTON_PREVIEW_CSS],
})
export class GhostButtonPreview { }

export const GHOST_BUTTON_PRESET: ComponentPreset = {
    id: 'ghost-button',
    name: 'Ghost Button',
    description: 'A minimal button with a subtle hover effect.',
    subcategoryIds: ['essential'],
    html: GHOST_BUTTON_HTML,
    css: GHOST_BUTTON_CSS,
    previewComponent: GhostButtonPreview,
    defaultPreviewEnvironmentId: 'light',
    previewColors: [
        { name: 'Text', hex: '#18181B' },
        { name: 'Hover', hex: '#E4E4E7' },
        { name: 'Active', hex: '#D4D4D8' },
        { name: 'Focus', hex: '#71717A' }
    ],
    previewColorOverrides: {
        dark: [
            { name: 'Text', hex: '#FFFFFF' },
            { name: 'Hover', hex: '#FFFFFF1A' },
            { name: 'Active', hex: '#FFFFFF33' },
            { name: 'Focus', hex: '#71717A' }
        ]
    }
}