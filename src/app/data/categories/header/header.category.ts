import { ComponentCategory } from "../../../models/components/component-category";
import { HEADER_CATEGORY_SUMMARY } from "../../category-catalog";
import { CENTERED_HEADER_PRESET } from "./presets/centered-header";
import { DASHBOARD_HEADER_PRESET } from "./presets/dashboard-header";
import { DROPDOWN_NAVIGATION_HEADER_PRESET } from "./presets/dropdown-navigation-header";
import { ECOMMERCE_HEADER_PRESET } from "./presets/ecommerce-header";
import { FLOATING_GLASS_HEADER_PRESET } from "./presets/floating-glass-header";
import { GRADIENT_HEADER_PRESET } from "./presets/gradient-header";
import { HAMBURGER_MENU_HEADER_PRESET } from "./presets/hamburger-menu-header";
import { MINIMAL_HEADER_PRESET } from "./presets/minimal-header";
import { NEO_BRUTALIST_HEADER_PRESET } from "./presets/neo-brutalist-header";
import { SPLIT_NAVIGATION_HEADER_PRESET } from "./presets/split-navigation-header";

export const HEADER_CATEGORY: ComponentCategory = {
    ...HEADER_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Clean and versatile website navigation headers.'
        },
        {
            id: 'styled',
            name: 'Styled',
            description: 'Headers with distinctive visual styles.'
        },
        {
            id: 'functional',
            name: 'Functional',
            description: 'Headers designed for specific application needs.'
        },
        {
            id: 'responsive',
            name: 'Responsive',
            description: 'Headers with advanced responsive navigation patterns.'
        }
    ],
    presets: [
        //essentials
        MINIMAL_HEADER_PRESET,
        CENTERED_HEADER_PRESET,
        SPLIT_NAVIGATION_HEADER_PRESET,
        //styled
        FLOATING_GLASS_HEADER_PRESET,
        NEO_BRUTALIST_HEADER_PRESET,
        GRADIENT_HEADER_PRESET,
        //functional
        DASHBOARD_HEADER_PRESET,
        ECOMMERCE_HEADER_PRESET,
        //responsive
        HAMBURGER_MENU_HEADER_PRESET,
        DROPDOWN_NAVIGATION_HEADER_PRESET
    ]
}