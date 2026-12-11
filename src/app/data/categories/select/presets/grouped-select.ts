import {
    Component,
    ElementRef,
    Injector,
    inject
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'
import { AdvancedSelectConfig, buildAdvancedSelectHtml, ADVANCED_SELECT_CSS, ADVANCED_SELECT_JS, ADVANCED_SELECT_PREVIEW_HTML, ADVANCED_SELECT_PREVIEW_CSS, AdvancedSelectState, ADVANCED_SELECT_COLORS, ADVANCED_SELECT_DARK_COLORS } from './advanced-select-shared'



const GROUPED_SELECT_CONFIG: AdvancedSelectConfig = {
    label: 'Technology',
    name: 'technology',
    placeholder: 'Select technology',
    defaultValue: '',

    groups: [
        {
            label: 'Frontend',
            options: [
                {
                    value: 'angular',
                    label: 'Angular'
                },
                {
                    value: 'react',
                    label: 'React'
                },
                {
                    value: 'vue',
                    label: 'Vue'
                }
            ]
        },
        {
            label: 'Backend',
            options: [
                {
                    value: 'spring-boot',
                    label: 'Spring Boot'
                },
                {
                    value: 'express',
                    label: 'Express'
                },
                {
                    value: 'django',
                    label: 'Django'
                }
            ]
        }
    ]
}

export const GROUPED_SELECT_HTML =
    buildAdvancedSelectHtml(GROUPED_SELECT_CONFIG)

export const GROUPED_SELECT_CSS =
    ADVANCED_SELECT_CSS

export const GROUPED_SELECT_JS =
    ADVANCED_SELECT_JS

@Component({
    selector: 'app-grouped-select-preview',
    standalone: true,
    template: ADVANCED_SELECT_PREVIEW_HTML,
    styles: [
        ADVANCED_SELECT_CSS,
        ADVANCED_SELECT_PREVIEW_CSS
    ],
    host: {
        '(document:click)': 'state.onDocumentClick($event)'
    }
})
export class GroupedSelectPreview {
    protected readonly state = new AdvancedSelectState(
        GROUPED_SELECT_CONFIG,
        inject<ElementRef<HTMLElement>>(ElementRef),
        inject(Injector)
    )
}

export const GROUPED_SELECT_PRESET: ComponentPreset = {
    id: 'grouped-select',
    name: 'Grouped Select',
    description: 'A categorized select with grouped options, keyboard navigation and a custom placeholder.',
    subcategoryIds: ['advanced'],

    html: GROUPED_SELECT_HTML,
    css: GROUPED_SELECT_CSS,
    javascript: GROUPED_SELECT_JS,
    previewComponent: GroupedSelectPreview,

    previewMinHeight: 440,

    previewColors: ADVANCED_SELECT_COLORS,

    previewColorOverrides: {
        dark: ADVANCED_SELECT_DARK_COLORS
    }
}