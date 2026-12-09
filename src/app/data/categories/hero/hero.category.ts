import { ComponentCategory } from "../../../models/components/component-category";
import { HERO_CATEGORY_SUMMARY } from "../../category-catalog";
import { ANIMATED_GRID_HERO_PRESET } from "./presets/animated-grid-hero";
import { AURORA_HERO_PRESET } from "./presets/aurora-hero";
import { CENTERED_HERO_PRESET } from "./presets/centered-hero";
import { GLASS_HERO_PRESET } from "./presets/glass-hero";
import { GLOW_HERO_PRESET } from "./presets/glow-hero";
import { GRADIENT_HERO_PRESET } from "./presets/gradient-hero";
import { NEO_BRUTALIST_HERO_PRESET } from "./presets/neo-brutalist-hero";
import { PORTFOLIO_HERO_PRESET } from "./presets/portfolio-hero";
import { PRODUCT_HERO_PRESET } from "./presets/product-hero";
import { SAAS_HERO_PRESET } from "./presets/saas-hero";
import { SPLIT_HERO_PRESET } from "./presets/split-hero";
import { TYPOGRAPHY_HERO_PRESET } from "./presets/typography-hero";

export const HERO_CATEGORY: ComponentCategory = {
    ...HERO_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Versatile hero sections with clean and responsive layouts.'
        },
        {
            id: 'styled',
            name: 'Styled',
            description: 'Hero sections with distinctive visual styles.'
        },
        {
            id: 'animated',
            name: 'Animated',
            description: 'Hero sections with dynamic backgrounds and visual effects.'
        },
        {
            id: 'showcase',
            name: 'Showcase',
            description: 'Purpose-built hero sections for products, software and portfolios.'
        }
    ],
    presets: [
        //essential
        CENTERED_HERO_PRESET,
        SPLIT_HERO_PRESET,
        TYPOGRAPHY_HERO_PRESET,
        //styled
        GLASS_HERO_PRESET,
        GRADIENT_HERO_PRESET,
        NEO_BRUTALIST_HERO_PRESET,
        //animated
        GLOW_HERO_PRESET,
        ANIMATED_GRID_HERO_PRESET,
        AURORA_HERO_PRESET,
        //showcase
        SAAS_HERO_PRESET,
        PRODUCT_HERO_PRESET,
        PORTFOLIO_HERO_PRESET
    ]
}