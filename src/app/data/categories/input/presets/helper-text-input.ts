import { Component, computed, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const HELPER_TEXT_INPUT_HTML = `
<div class="helper-field">
  <label class="helper-label">
    <span>Username</span>

    <input
      type="text"
      class="helper-input"
      name="username"
      placeholder="Choose a username"
      autocomplete="username"
      pattern="[a-zA-Z0-9_]{3,20}"
      required
    />
  </label>

  <ul class="helper-rules">
    <li class="helper-rule" data-rule="min-length" data-met="false">
      <span class="helper-rule-icon" aria-hidden="true"></span>
      <span>At least 3 characters</span>
      <span class="helper-rule-status">Not met</span>
    </li>

    <li class="helper-rule" data-rule="max-length" data-met="false">
      <span class="helper-rule-icon" aria-hidden="true"></span>
      <span>Maximum 20 characters</span>
      <span class="helper-rule-status">Not met</span>
    </li>

    <li class="helper-rule" data-rule="characters" data-met="false">
      <span class="helper-rule-icon" aria-hidden="true"></span>
      <span>Letters, numbers and underscores only</span>
      <span class="helper-rule-status">Not met</span>
    </li>
  </ul>

  <p class="helper-summary" aria-live="polite">
    0 of 3 requirements met.
  </p>
</div>
`

export const HELPER_TEXT_INPUT_CSS = `
.helper-field {
  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.helper-label {
  display: flex;
  flex-direction: column;
  gap: 8px;

  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.helper-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.helper-input::placeholder {
  color: #71717a;
}

.helper-input:hover:not(:disabled) {
  border-color: #a1a1aa;
}

.helper-input:focus {
  outline: 2px solid transparent;

  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.helper-rules {
  display: flex;
  flex-direction: column;
  gap: 8px;

  margin: 0;
  padding: 0;

  list-style: none;
}

.helper-rule {
  display: flex;
  align-items: center;
  gap: 8px;

  color: #71717a;
  font-size: 0.75rem;
  line-height: 1.5;

  transition: color 150ms ease;
}

.helper-rule-icon {
  position: relative;

  box-sizing: border-box;

  display: grid;
  place-items: center;

  width: 16px;
  height: 16px;

  border: 1px solid currentColor;
  border-radius: 50%;

  flex-shrink: 0;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.helper-rule-icon::after {
  content: '';

  width: 7px;
  height: 4px;

  border-left: 1.5px solid #ffffff;
  border-bottom: 1.5px solid #ffffff;

  transform: translateY(-1px) rotate(-45deg);

  opacity: 0;
}

.helper-rule[data-met="true"] {
  color: #15803d;
}

.helper-rule[data-met="true"] .helper-rule-icon {
  background: #15803d;
  border-color: #15803d;
}

.helper-rule[data-met="true"] .helper-rule-icon::after {
  opacity: 1;
}

.helper-rule-status,
.helper-summary {
  position: absolute;

  width: 1px;
  height: 1px;

  margin: -1px;
  padding: 0;

  overflow: hidden;
  clip-path: inset(50%);

  border: 0;
  white-space: nowrap;
}

.helper-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .helper-input,
  .helper-rule,
  .helper-rule-icon {
    transition: none;
  }
}
`

export const HELPER_TEXT_INPUT_JS = `
(() => {
  let nextId = 0;

  document.querySelectorAll('.helper-field').forEach(field => {
    const input = field.querySelector('.helper-input');
    const list = field.querySelector('.helper-rules');
    const summary = field.querySelector('.helper-summary');

    if (!input || !list || !summary) return;

    const rules = Array.from(
      list.querySelectorAll('.helper-rule')
    );

    let listId;

    do {
      listId = 'helper-rules-' + nextId++;
    } while (document.getElementById(listId));

    list.id = listId;
    input.setAttribute('aria-describedby', listId);

    function updateRules() {
      const value = input.value;

      const results = {
        'min-length': value.length >= 3,
        'max-length': value.length > 0 && value.length <= 20,
        'characters': /^[a-zA-Z0-9_]+$/.test(value)
      };

      rules.forEach(rule => {
        const met = results[rule.dataset.rule] === true;

        rule.dataset.met = String(met);

        const status = rule.querySelector('.helper-rule-status');

        if (status) {
          status.textContent = met ? 'Met' : 'Not met';
        }
      });

      const completed = Object.values(results)
        .filter(Boolean)
        .length;

      const text = completed + ' of 3 requirements met.';

      if (summary.textContent !== text) {
        summary.textContent = text;
      }
    }

    input.addEventListener('input', updateRules);

    updateRules();
  });
})();
`

const HELPER_TEXT_INPUT_PREVIEW_HTML = `
<div class="helper-field">
  <label class="helper-label">
    <span>Username</span>

    <input
      #field
      type="text"
      class="helper-input"
      name="username"
      placeholder="Choose a username"
      autocomplete="off"
      pattern="[a-zA-Z0-9_]{3,20}"
      required
      [attr.aria-describedby]="rulesId"
      (input)="value.set(field.value)"
    />
  </label>

  <ul class="helper-rules" [id]="rulesId">
    @for (rule of rules(); track rule.id) {
      <li
        class="helper-rule"
        [attr.data-met]="rule.met"
      >
        <span
          class="helper-rule-icon"
          aria-hidden="true"
        ></span>

        <span>{{ rule.label }}</span>

        <span class="helper-rule-status">
          {{ rule.met ? 'Met' : 'Not met' }}
        </span>
      </li>
    }
  </ul>

  <p class="helper-summary" aria-live="polite">
    {{ completedRules() }} of {{ rules().length }} requirements met.
  </p>
</div>
`

const HELPER_TEXT_INPUT_PREVIEW_CSS = `
:host {
  display: block;
  width: min(100%, 300px);
}

:host-context([data-preview-environment="dark"])
  .helper-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .helper-rule {
    color: #a1a1aa;
}

:host-context([data-preview-environment="dark"])
  .helper-rule[data-met="true"] {
    color: #4ade80;
}

:host-context([data-preview-environment="dark"])
  .helper-rule[data-met="true"] .helper-rule-icon {
    background: #4ade80;
    border-color: #4ade80;
}

:host-context([data-preview-environment="dark"])
  .helper-rule[data-met="true"] .helper-rule-icon::after {
    border-color: #18181b;
}
`

let helperInputInstance = 0

@Component({
  selector: 'app-helper-text-input-preview',
  standalone: true,
  template: HELPER_TEXT_INPUT_PREVIEW_HTML,
  styles: [
    HELPER_TEXT_INPUT_CSS,
    HELPER_TEXT_INPUT_PREVIEW_CSS
  ],
})
export class HelperTextInputPreview {
  protected readonly rulesId =
    'grimoire-helper-rules-' + helperInputInstance++

  protected readonly value = signal('')

  protected readonly rules = computed(() => {
    const value = this.value()

    return [
      {
        id: 'min-length',
        label: 'At least 3 characters',
        met: value.length >= 3
      },
      {
        id: 'max-length',
        label: 'Maximum 20 characters',
        met: value.length > 0 && value.length <= 20
      },
      {
        id: 'characters',
        label: 'Letters, numbers and underscores only',
        met: /^[a-zA-Z0-9_]+$/.test(value)
      }
    ]
  })

  protected readonly completedRules = computed(() =>
    this.rules().filter(rule => rule.met).length
  )
}

export const HELPER_TEXT_INPUT_PRESET: ComponentPreset = {
  id: 'helper-text-input',
  name: 'Helper Text Input',
  description: 'An input field with a live checklist of validation requirements.',
  subcategoryIds: ['validation'],

  html: HELPER_TEXT_INPUT_HTML,
  css: HELPER_TEXT_INPUT_CSS,
  javascript: HELPER_TEXT_INPUT_JS,
  previewComponent: HelperTextInputPreview,

  previewMinHeight: 280,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Focus', hex: '#4F46E5' },
    { name: 'Success', hex: '#15803D' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text & Checkmark', hex: '#18181B' },
      { name: 'Placeholder', hex: '#71717A' },
      { name: 'Muted Text', hex: '#A1A1AA' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Focus', hex: '#4F46E5' },
      { name: 'Success', hex: '#4ADE80' }
    ]
  }
}