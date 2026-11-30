import { Type } from "@angular/core"

export interface ComponentPreset {
    id: string
    name: string
    description: string
    
    html: string
    css: string
    scss?: string 

    previewComponent: Type<unknown>
}