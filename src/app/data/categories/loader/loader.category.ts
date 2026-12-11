import { ComponentCategory } from "../../../models/components/component-category";
import { LOADER_CATEGORY_SUMMARY } from "../../category-catalog";
import { BOUNCING_DOTS_PRESET } from "./presets/bouncing-dots";
import { CARD_SKELETON_PRESET } from "./presets/card-skeleton";
import { CIRCULAR_SPINNER_PRESET } from "./presets/circular-spinner";
import { DUAL_RING_PRESET } from "./presets/dual-ring";
import { FLIP_SQUARE_PRESET } from "./presets/flip-square";
import { LINEAR_LOADER_PRESET } from "./presets/linear-loader";
import { ORBIT_LOADER_PRESET } from "./presets/orbit-loader";
import { PULSE_LOADER_PRESET } from "./presets/pulse-loader";
import { TEXT_SKELETON_PRESET } from "./presets/text-skeleton";
import { WAVE_BARS_PRESET } from "./presets/wave-bars";

export const LOADER_CATEGORY: ComponentCategory = {
    ...LOADER_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Classic loading indicators for common loading states.'
        },
        {
            id: 'animated',
            name: 'Animated',
            description: 'Creative loading indicators with dynamic CSS animations.'
        },
        {
            id: 'progress',
            name: 'Progress',
            description: 'Loading indicators for ongoing operations and progress states.'
        },
        {
            id: 'skeleton',
            name: 'Skeleton',
            description: 'Animated content placeholders for asynchronous interfaces.'
        }
    ],
    presets: [
        //essential
        CIRCULAR_SPINNER_PRESET,
        BOUNCING_DOTS_PRESET,
        DUAL_RING_PRESET,
        //animated
        PULSE_LOADER_PRESET,
        WAVE_BARS_PRESET,
        ORBIT_LOADER_PRESET,
        FLIP_SQUARE_PRESET,
        //progress
        LINEAR_LOADER_PRESET,
        //skeleton
        TEXT_SKELETON_PRESET,
        CARD_SKELETON_PRESET
    ]
}