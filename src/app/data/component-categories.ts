import { PRIMARY_BUTTON_CSS, PRIMARY_BUTTON_HTML, PrimaryButtonPreview } from "../component library/button/primary-button-preview";
import { ComponentCategory } from "../domain/components/component-category";

export const COMPONENT_CATEGORIES: readonly ComponentCategory[] = [
  {
    id: 'hero',
    name: 'Hero',
    description: 'Hero components for landing pages.',
    kind: 'hero',
    url: '/library/hero',
    presets: []
  },
  {
    id: 'button',
    name: 'Button',
    description: 'Interactive button components.',
    kind: 'button',
    url: '/library/button',
    presets: [
      {
        id: 'primary-button',
        name: 'Primary Button',
        description: 'A simple primaryy button.',
        html: PRIMARY_BUTTON_HTML,
        css: PRIMARY_BUTTON_CSS,
        previewComponent: PrimaryButtonPreview
      }
    ]
  },
]
