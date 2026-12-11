import { ComponentCategory } from "../../../models/components/component-category";
import { CARD_CATEGORY_SUMMARY } from "../../category-catalog";
import { ANIMATED_BORDER_CARD_PRESET } from "./presets/animated-border-card";
import { BLOG_CARD_PRESET } from "./presets/blog-card";
import { DISMISSIBLE_CARD_PRESET } from "./presets/dismissible-card";
import { ELEVATED_CARD_PRESET } from "./presets/elevated-card";
import { EXPANDABLE_CARD_PRESET } from "./presets/expandable-card";
import { FLIP_CARD_PRESET } from "./presets/flip-card";
import { GLASS_CARD_PRESET } from "./presets/glass-card";
import { GRADIENT_CARD_PRESET } from "./presets/gradient-card";
import { HOVER_LIFT_CARD_PRESET } from "./presets/hover-lift-card";
import { IMAGE_CARD_PRESET } from "./presets/image-card";
import { MINIMAL_CARD_PRESET } from "./presets/minimal-card";
import { NEO_BRUTALIST_CARD_PRESET } from "./presets/neo-brutalist-card";
import { OUTLINE_CARD_PRESET } from "./presets/outline-card";
import { PRICING_CARD_PRESET } from "./presets/pricing-card";
import { PRODUCT_CARD_PRESET } from "./presets/product-card";
import { PROFILE_CARD_PRESET } from "./presets/profile-card";
import { SELECTABLE_CARD_PRESET } from "./presets/selectable-card";
import { SPOTLIGHT_CARD_PRESET } from "./presets/spotlight-card";
import { STATISTICS_CARD_PRESET } from "./presets/statistics-card";
import { TESTIMONIAL_CARD_PRESET } from "./presets/testimonial-card";

export const CARD_CATEGORY: ComponentCategory = {
    ...CARD_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Simple cards for everyday interfaces.'
        },
        {
            id: 'content',
            name: 'Content',
            description: 'Cards designed for specific types of content.'
        },
        {
            id: 'styled',
            name: 'Styled',
            description: 'Cards with distinctive visual styles.'
        },
        {
            id: 'animated',
            name: 'Animated',
            description: 'Cards with interactive visual effects.'
        },
        {
            id: 'functional',
            name: 'Functional',
            description: 'Cards with additional interactive functionality.'
        }
    ],
    presets: [
        //essential
        MINIMAL_CARD_PRESET,
        OUTLINE_CARD_PRESET,
        ELEVATED_CARD_PRESET,
        //content
        PROFILE_CARD_PRESET,
        BLOG_CARD_PRESET,
        IMAGE_CARD_PRESET,
        PRODUCT_CARD_PRESET,
        PRICING_CARD_PRESET,
        TESTIMONIAL_CARD_PRESET,
        STATISTICS_CARD_PRESET,
        //styled
        GLASS_CARD_PRESET,
        GRADIENT_CARD_PRESET,
        NEO_BRUTALIST_CARD_PRESET,
        //animated
        HOVER_LIFT_CARD_PRESET,
        FLIP_CARD_PRESET,
        ANIMATED_BORDER_CARD_PRESET,
        SPOTLIGHT_CARD_PRESET,
        //functional
        EXPANDABLE_CARD_PRESET,
        SELECTABLE_CARD_PRESET,
        DISMISSIBLE_CARD_PRESET
    ]
}