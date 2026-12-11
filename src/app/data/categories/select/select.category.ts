import { ComponentCategory } from "../../../models/components/component-category";
import { SELECT_CATEGORY_SUMMARY } from "../../category-catalog";
import { CUSTOM_DROPDOWN_PRESET } from "./presets/custom-dropdown";
import { GROUPED_SELECT_PRESET } from "./presets/grouped-select";
import { ICON_SELECT_PRESET } from "./presets/icon-select";
import { MULTI_SELECT_PRESET } from "./presets/multi-select";
import { NATIVE_SELECT_PRESET } from "./presets/native-select";
import { SEARCHABLE_SELECT_PRESET } from "./presets/searchable-select";

export const SELECT_CATEGORY: ComponentCategory = {
    ...SELECT_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Clean and versatile selection components.'
        },
        {
            id: 'functional',
            name: 'Functional',
            description: 'Interactive selection components with advanced functionality.'
        },
        {
            id: 'advanced',
            name: 'Advanced',
            description: 'Selection components with enriched options and structured content.'
        }
    ],
    presets: [
        //essential
        NATIVE_SELECT_PRESET,
        CUSTOM_DROPDOWN_PRESET,
        //functional
        SEARCHABLE_SELECT_PRESET,
        MULTI_SELECT_PRESET,
        //advanced
        ICON_SELECT_PRESET,
        GROUPED_SELECT_PRESET
    ]
}