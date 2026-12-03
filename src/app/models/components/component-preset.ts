import { Type } from "@angular/core"
import { PreviewEnvironment } from "./preview-enviroment"

export interface ComponentPreset {
    readonly id: string
    readonly name: string
    readonly description: string
    readonly subcategoryIds: readonly string[] 
    
    readonly html: string
    readonly css: string
    readonly scss?: string 
    readonly javascript?: string

    previewComponent: Type<unknown>

    readonly previewEnvironments?: readonly PreviewEnvironment[]
    readonly defaultPreviewEnvironmentId?: string

    readonly previewMinHeight?: number
}