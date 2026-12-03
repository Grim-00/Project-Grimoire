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
  description: 'Hero sections for landing pages.',
  kind: 'hero',
  url: '/library/hero'
};

export const COMPONENT_CATEGORIES: readonly ComponentCategorySummary[] = [
  BUTTON_CATEGORY_SUMMARY,
  HERO_CATEGORY_SUMMARY
];