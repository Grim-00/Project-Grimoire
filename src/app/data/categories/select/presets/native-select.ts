import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const NATIVE_SELECT_HTML = `
<label class="native-select-field">
  <span class="native-select-label">
    Programming language
  </span>

  <span class="native-select-wrapper">
    <select class="native-select" name="language">
      <option value="" disabled>
        Select a language
      </option>

      <option value="typescript" selected>TypeScript</option>
      <option value="javascript">JavaScript</option>
      <option value="java">Java</option>
      <option value="python">Python</option>
      <option value="rust">Rust</option>
    </select>

    <svg
      class="native-select-chevron"
      width="18" height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </span>
</label>
`

export const NATIVE_SELECT_CSS = `
.native-select-field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.native-select-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;
}

.native-select-wrapper {
  position: relative;

  display: block;

  width: 100%;
}

.native-select {
  appearance: none;

  box-sizing: border-box;

  width: 100%;
  height: 44px;
  padding: 0 40px 0 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;

  cursor: pointer;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.native-select:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.native-select:focus {
  outline: none;

  border-color: #4f46e5;

  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

.native-select-chevron {
  position: absolute;
  top: 50%;
  right: 12px;

  color: #71717a;

  transform: translateY(-50%);

  pointer-events: none;
}

.native-select:disabled {
  background: #f4f4f5;
  color: #a1a1aa;

  cursor: not-allowed;
}

.native-select option {
  background: #ffffff;
  color: #18181b;
}

.native-select option:disabled {
  color: #a1a1aa;
}

@media (prefers-reduced-motion: reduce) {
  .native-select {
    transition: none;
  }
}

@media (forced-colors: active) {
  .native-select {
    appearance: auto;
  }

  .native-select-chevron {
    display: none;
  }

  .native-select:focus {
    outline: 2px solid Highlight;
  }
}
`

const NATIVE_SELECT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .native-select-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-native-select-preview',
  standalone: true,
  template: NATIVE_SELECT_HTML,
  styles: [
    NATIVE_SELECT_CSS,
    NATIVE_SELECT_PREVIEW_CSS
  ],
})
export class NativeSelectPreview {}

export const NATIVE_SELECT_PRESET: ComponentPreset = {
  id: 'native-select',
  name: 'Native Select',
  description: 'A clean native HTML select with a custom chevron, focus states and disabled styling.',
  subcategoryIds: ['essential'],

  html: NATIVE_SELECT_HTML,
  css: NATIVE_SELECT_CSS,
  previewComponent: NativeSelectPreview,

  previewMinHeight: 400,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Label & Text', hex: '#18181B' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Hover Border', hex: '#A1A1AA' },
    { name: 'Chevron', hex: '#71717A' },
    { name: 'Focus', hex: '#4F46E5' },
    { name: 'Focus Ring', hex: '#4F46E526' },
    { name: 'Disabled Background', hex: '#F4F4F5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Hover Border', hex: '#A1A1AA' },
      { name: 'Chevron', hex: '#71717A' },
      { name: 'Focus', hex: '#4F46E5' },
      { name: 'Focus Ring', hex: '#4F46E526' },
      { name: 'Disabled Background', hex: '#F4F4F5' }
    ]
  }
}