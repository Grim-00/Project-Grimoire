import { Component } from '@angular/core';
import { ComponentPreset } from '../../../../models/components/component-preset';

export const PRIMARY_BUTTON_HTML = `
<button class="primary-button">
  Get started
</button>
`;

export const PRIMARY_BUTTON_CSS = `
.primary-button {
  padding: 12px 24px;
  background: #0a0a0a;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.primary-button:hover {
  background: #333333;
}
`;

@Component({
  selector: 'app-primary-button-preview',
  template: PRIMARY_BUTTON_HTML,
  styles: [PRIMARY_BUTTON_CSS],
})
export class PrimaryButtonPreview { }

export const PRIMARY_BUTTON_PRESET: ComponentPreset = {
  id: 'primary-button',
  name: 'Primary Button',
  description: 'A simple primary button.',
  subcategoryIds: ['essential'],
  html: PRIMARY_BUTTON_HTML,
  css: PRIMARY_BUTTON_CSS,
  previewComponent: PrimaryButtonPreview,

  previewColors: [
    { name: 'Background', hex: '#0a0a0a' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Hover', hex: '#333333' }
  ]
}