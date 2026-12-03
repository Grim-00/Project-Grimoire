import { Injectable } from "@angular/core";
import { ComponentCategory, ComponentCategorySummary } from "../models/components/component-category";
import { COMPONENT_CATEGORIES } from "../data/category-catalog";
import { CATEGORY_LOADERS } from "../data/category-registry";

@Injectable({providedIn: 'root'})
export class CategoryService {
    getCategories(): readonly ComponentCategorySummary[] {
        return COMPONENT_CATEGORIES
    }

    getCategorySummary(id: string): ComponentCategorySummary | undefined {
        return COMPONENT_CATEGORIES.find(category => category.id === id)
    }

    async getCategory(id: string): Promise<ComponentCategory | undefined> {
        if(!Object.hasOwn(CATEGORY_LOADERS, id)) return undefined

        const loader = CATEGORY_LOADERS[id]
        if(!loader) return undefined

        return loader()
    }
}