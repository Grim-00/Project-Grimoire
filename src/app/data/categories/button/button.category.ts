import { ComponentCategory } from "../../../models/components/component-category";
import { BUTTON_CATEGORY_SUMMARY } from "../../category-catalog";
import { ANIMATED_BORDER_BUTTON_PRESET } from "./presets/animated-broder-button";
import { ARROW_BUTTON_PRESET } from "./presets/arrow-button";
import { CONFIRM_BUTTON_PRESET } from "./presets/confirm-button";
import { COPY_BUTTON_PRESET } from "./presets/copy-button";
import { DESTRUCTIVE_BUTTON_PRESET } from "./presets/destructive-button";
import { GHOST_BUTTON_PRESET } from "./presets/ghost-button";
import { GLASS_BUTTON_PRESET } from "./presets/glass-button";
import { GLOW_BUTTON_PRESET } from "./presets/glow-button";
import { GRADIENT_BUTTON_PRESET } from "./presets/graadient-button";
import { ICON_BUTTON_PRESET } from "./presets/icon-button";
import { LINK_BUTTON_PRESET } from "./presets/link-button";
import { LOADING_BUTTON_PRESET } from "./presets/loading-button";
import { NEO_BRUTALIST_BUTTON_PRESET } from "./presets/neo-brutalist-button";
import { OUTLINE_BUTTON_PRESET } from "./presets/outline-button";
import { PILL_BUTTON_PRESET } from "./presets/pill-button";
import { PRIMARY_BUTTON_PRESET } from "./presets/primary-button";
import { RIPPLE_BUTTON_PRESET } from "./presets/ripple-button";
import { SCALE_BUTTON_PRESET } from "./presets/scale-button";
import { SECONDARY_BUTTON_PRESET } from "./presets/secondary-button";
import { SHINE_BUTTON_PRESET } from "./presets/shine-button";
import { SLIDE_FILL_BUTTON_PRESET } from "./presets/slide-fill-button";
import { SPLIT_BUTTON_PRESET } from "./presets/split-button";
import { THREE_D_BUTTON_PRESET } from "./presets/three-d-button";
import { TOGGLE_BUTTON_PRESET } from "./presets/toggle-button";

export const BUTTON_CATEGORY: ComponentCategory = {
    ...BUTTON_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Buttons for everyday interfaces.'
        },
        {
            id: 'styled',
            name: 'Styled',
            description: 'Buttons with distinctive visual styles.'
        },
        {
            id: 'animated',
            name: 'Animated',
            description: 'Buttons with interactive animations.'
        },
        {
            id: 'functional',
            name: 'Functional',
            description: 'Buttons with additional functionality.'
        }
    ],
    presets: [
        //essentials
        PRIMARY_BUTTON_PRESET,
        SECONDARY_BUTTON_PRESET,
        OUTLINE_BUTTON_PRESET,
        GHOST_BUTTON_PRESET,
        DESTRUCTIVE_BUTTON_PRESET,
        LINK_BUTTON_PRESET,
        //styled
        GRADIENT_BUTTON_PRESET,
        GLOW_BUTTON_PRESET,
        NEO_BRUTALIST_BUTTON_PRESET,
        PILL_BUTTON_PRESET,
        THREE_D_BUTTON_PRESET,
        GLASS_BUTTON_PRESET,
        //animated
        SLIDE_FILL_BUTTON_PRESET,
        ARROW_BUTTON_PRESET,
        SCALE_BUTTON_PRESET,
        SHINE_BUTTON_PRESET,
        ANIMATED_BORDER_BUTTON_PRESET,
        RIPPLE_BUTTON_PRESET,
        //functional
        LOADING_BUTTON_PRESET,
        COPY_BUTTON_PRESET,
        ICON_BUTTON_PRESET,
        TOGGLE_BUTTON_PRESET,
        SPLIT_BUTTON_PRESET,
        CONFIRM_BUTTON_PRESET
    ]
}