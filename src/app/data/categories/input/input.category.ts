import { ComponentCategory } from "../../../models/components/component-category";
import { INPUT_CATEGORY_SUMMARY } from "../../category-catalog";
import { ANIMATED_UNDERLINE_INPUT_PRESET } from "./presets/animated-underline-input";
import { CHARACTER_COUNTER_INPUT_PRESET } from "./presets/character-counter-input";
import { CLEARABLE_INPUT_PRESET } from "./presets/clearable-input";
import { FILLED_INPUT_PRESET } from "./presets/filled-input";
import { FLOATING_LABEL_INPUT_PRESET } from "./presets/floating-label-input";
import { GLASS_INPUT_PRESET } from "./presets/glass-input";
import { GLOW_INPUT_PRESET } from "./presets/glow-input";
import { GRADIENT_BORDER_INPUT_PRESET } from "./presets/gradient-border-input";
import { HELPER_TEXT_INPUT_PRESET } from "./presets/helper-text-input";
import { NEO_BRUTALIST_INPUT_PRESET } from "./presets/neo-brutalist-input";
import { NUMBER_INPUT_PRESET } from "./presets/number-input";
import { OTP_INPUT_PRESET } from "./presets/otp-input";
import { OUTLINE_INPUT_PRESET } from "./presets/outline-input";
import { PASSWORD_INPUT_PRESET } from "./presets/password-input";
import { SEARCH_INPUT_PRESET } from "./presets/search-input";
import { TEXT_INPUT_PRESET } from "./presets/text-input";
import { UNDERLINE_INPUT_PRESET } from "./presets/underline-input";
import { VALIDATION_INPUT_PRESET } from "./presets/validation-input";

export const INPUT_CATEGORY: ComponentCategory = {
    ...INPUT_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Simple input fields for everyday interfaces.'
        },
        {
            id: 'styled',
            name: 'Styled',
            description: 'Input fields with distinctive visual styles.'
        },
        {
            id: 'animated',
            name: 'Animated',
            description: 'Input fields with animated interaction effects.'
        },
        {
            id: 'functional',
            name: 'Functional',
            description: 'Input fields with additional interactive functionality.'
        },
        {
            id: 'validation',
            name: 'Validation',
            description: 'Input fields with validation and contextual feedback.'
        }
    ],
    presets: [
        //essential
        TEXT_INPUT_PRESET,
        OUTLINE_INPUT_PRESET,
        FILLED_INPUT_PRESET,
        UNDERLINE_INPUT_PRESET,
        //styled
        GLASS_INPUT_PRESET,
        NEO_BRUTALIST_INPUT_PRESET,
        GRADIENT_BORDER_INPUT_PRESET,
        //animated
        FLOATING_LABEL_INPUT_PRESET,
        ANIMATED_UNDERLINE_INPUT_PRESET,
        GLOW_INPUT_PRESET,
        //functional
        SEARCH_INPUT_PRESET,
        PASSWORD_INPUT_PRESET,
        CLEARABLE_INPUT_PRESET,
        NUMBER_INPUT_PRESET,
        CHARACTER_COUNTER_INPUT_PRESET,
        OTP_INPUT_PRESET,
        //validation
        VALIDATION_INPUT_PRESET,
        HELPER_TEXT_INPUT_PRESET
    ]
}