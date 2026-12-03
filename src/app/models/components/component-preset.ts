import { Type } from "@angular/core"

export interface ComponentPreset {
    id: string
    name: string
    description: string
    subcategoryIds: string[] 
    
    html: string
    css: string
    scss?: string 
    javascript?: string

    previewComponent: Type<unknown>
}