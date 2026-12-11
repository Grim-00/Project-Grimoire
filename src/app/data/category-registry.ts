import { ComponentCategory } from "../models/components/component-category";

export type CategoryLoader = () => Promise<ComponentCategory>

export const CATEGORY_LOADERS: Readonly<Partial<Record<string, CategoryLoader>>> = {
    button: () => import('./categories/button/button.category').then(module => module.BUTTON_CATEGORY),

    hero: () => import('./categories/hero/hero.category').then(module => module.HERO_CATEGORY),

    card: () => import('./categories/card/card.category').then(module => module.CARD_CATEGORY),

    input: () => import('./categories/input/input.category').then(module => module.INPUT_CATEGORY),

    header: () => import('./categories/header/header.category').then(module => module.HEADER_CATEGORY),

    banner: () => import('./categories/banner/banner.category').then(module => module.BANNER_CATEGORY),

    select: () => import('./categories/select/select.category').then(module => module.SELECT_CATEGORY),

    loader: () => import('./categories/loader/loader.category').then(module => module.LOADER_CATEGORY)
}