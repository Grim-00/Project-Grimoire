import { ComponentCategorySummary } from "../models/components/component-category";

export const BUTTON_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'button',
  name: 'Button',
  description: 'Interactive button components.',
  kind: 'button',
  url: '/library/button'
};

export const HERO_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'hero',
  name: 'Hero',
  description: 'Responsive hero sections for landing pages, products and websites.',
  kind: 'hero',
  url: '/library/hero'
}

export const CARD_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'card',
  name: 'Card',
  description: 'Versatile containers for displaying and organizing content.',
  kind: 'card',
  url: '/library/card'
}

export const INPUT_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'input',
  name: 'Input',
  description: 'Interactive fields for entering and managing user data.',
  kind: 'input',
  url: '/library/input'
}

export const HEADER_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'header',
  name: 'Header',
  description: 'Responsive headers and navigation components for websites and applications.',
  kind: 'header',
  url: '/library/header'
}

export const BANNER_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'banner',
  name: 'Banner',
  description: 'Informational, promotional and interactive banners for websites and applications.',
  kind: 'banner',
  url: '/library/banner'
}

export const SELECT_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'select',
  name: 'Select',
  description: 'Native and customizable selection components for forms and applications.',
  kind: 'select',
  url: '/library/select'
}

export const LOADER_CATEGORY_SUMMARY: ComponentCategorySummary = {
  id: 'loader',
  name: 'Loader',
  description: 'Animated loading indicators, progress bars and skeleton placeholders.',
  kind: 'loader',
  url: '/library/loader'
}

export const COMPONENT_CATEGORIES: readonly ComponentCategorySummary[] = [
  BUTTON_CATEGORY_SUMMARY,
  HERO_CATEGORY_SUMMARY,
  CARD_CATEGORY_SUMMARY,
  INPUT_CATEGORY_SUMMARY,
  HEADER_CATEGORY_SUMMARY,
  BANNER_CATEGORY_SUMMARY,
  SELECT_CATEGORY_SUMMARY,
  LOADER_CATEGORY_SUMMARY,
]