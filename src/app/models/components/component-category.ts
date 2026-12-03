import { ComponentKind } from "./component-kind"
import { ComponentPreset } from "./component-preset"

export interface ComponentCategorySummary {
    readonly id: string
    readonly name: string
    readonly description: string
    readonly kind: ComponentKind
    readonly url?: string
}

export interface ComponentCategory extends ComponentCategorySummary{
    subcategories?: readonly ComponentSubCategory[]
    presets: readonly ComponentPreset[]
}

export interface ComponentSubCategory {
    readonly id: string
    readonly name: string
    readonly description: string
}