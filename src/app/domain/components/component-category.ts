import { ComponentKind } from "./component-kind"
import { ComponentPreset } from "./component-preset"

export interface ComponentCategory {
    readonly id: string
    readonly name: string
    readonly description: string
    readonly kind: ComponentKind
    readonly url?: string

    presets: readonly ComponentPreset[]

}