import { ComponentCategory } from "../../../models/components/component-category";
import { BANNER_CATEGORY_SUMMARY } from "../../category-catalog";
import { ANNOUNCEMENT_BANNER_PRESET } from "./presets/announcement-banner";
import { COOKIE_CONSENT_BANNER_PRESET } from "./presets/cookie-consent-banner";
import { COUNTDOWN_BANNER_PRESET } from "./presets/countdown-banner";
import { DISMISSIBLE_BANNER_PRESET } from "./presets/dismissible-banner";
import { GRADIENT_PROMOTION_BANNER_PRESET } from "./presets/gradient-promotion-banner";
import { NEWSLETTER_BANNER_PRESET } from "./presets/newsletter-banner";
import { STATUS_BANNER_PRESET } from "./presets/status-banner";
import { WARNING_BANNER_PRESET } from "./presets/warning-banner";

export const BANNER_CATEGORY: ComponentCategory = {
    ...BANNER_CATEGORY_SUMMARY,
    subcategories: [
        {
            id: 'essential',
            name: 'Essential',
            description: 'Informational banners for announcements, statuses and important notices.'
        },
        {
            id: 'promotional',
            name: 'Promotional',
            description: 'Banners designed to promote offers, products and subscriptions.'
        },
        {
            id: 'functional',
            name: 'Functional',
            description: 'Interactive banners with additional functionality and user controls.'
        }
    ],
    presets: [
        //essential
        ANNOUNCEMENT_BANNER_PRESET,
        STATUS_BANNER_PRESET,
        WARNING_BANNER_PRESET,
        //promotional
        GRADIENT_PROMOTION_BANNER_PRESET,
        COUNTDOWN_BANNER_PRESET,
        NEWSLETTER_BANNER_PRESET,
        //functional
        COOKIE_CONSENT_BANNER_PRESET,
        DISMISSIBLE_BANNER_PRESET
    ]
}