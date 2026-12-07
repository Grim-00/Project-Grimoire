import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const SEARCH_INPUT_HTML = `
<label class="search-field">
  <span class="search-field-label">Search</span>

  <span class="search-input-wrapper">
    <svg
      class="search-input-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>

    <input
      type="search"
      class="search-input"
      name="search"
      placeholder="Search components..."
      autocomplete="off"
    />
  </span>
</label>
`

export const SEARCH_INPUT_CSS = `
.search-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.search-field-label {
  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.search-input-wrapper {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 10px;

  padding: 0 12px;

  background: #ffffff;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.search-input-icon {
  color: #71717a;
  flex-shrink: 0;

  transition: color 150ms ease;
}

.search-input {
  box-sizing: border-box;

  flex: 1;
  width: 100%;
  min-width: 0;
  padding: 12px 0;

  background: transparent;
  color: #18181b;

  border: none;

  font-family: inherit;
  font-size: 0.875rem;
}

.search-input::placeholder {
  color: #71717a;
}

.search-input:focus {
  outline: none;
}

.search-input-wrapper:hover {
  border-color: #a1a1aa;
}

.search-input-wrapper:focus-within {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.search-input-wrapper:focus-within .search-input-icon {
  color: #4f46e5;
}

.search-input:disabled {
  cursor: not-allowed;
}

.search-input-wrapper:has(.search-input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .search-input-wrapper,
  .search-input-icon {
    transition: none;
  }
}
`

const SEARCH_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .search-field-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-search-input-preview',
  standalone: true,
  template: SEARCH_INPUT_HTML,
  styles: [
    SEARCH_INPUT_CSS,
    SEARCH_INPUT_PREVIEW_CSS
  ],
})
export class SearchInputPreview {}

export const SEARCH_INPUT_PRESET: ComponentPreset = {
  id: 'search-input',
  name: 'Search Input',
  description: 'A native search field with an integrated icon and reactive focus states.',
  subcategoryIds: ['functional'],

  html: SEARCH_INPUT_HTML,
  css: SEARCH_INPUT_CSS,
  previewComponent: SearchInputPreview,

  previewMinHeight: 220,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Placeholder & Icon', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Focus', hex: '#4F46E5' }
  ]
}