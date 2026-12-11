import {
  Component,
  ElementRef,
  computed,
  inject,
  signal
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'

const MULTI_SELECT_OPTIONS = [
  { value: 'angular', label: 'Angular' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'java', label: 'Java' },
  { value: 'scss', label: 'SCSS' },
  { value: 'spring-boot', label: 'Spring Boot' }
] as const

const MULTI_SELECT_CHEVRON = `
<svg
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
`

const MULTI_SELECT_REMOVE_ICON = `
<svg
  width="12" height="12"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2.5"
  stroke-linecap="round"
  aria-hidden="true"
>
  <path d="m6 6 12 12M18 6 6 18" />
</svg>
`

export const MULTI_SELECT_HTML = `
<div class="multi-select">
  <span class="multi-select-label">
    Skills
  </span>

  <div class="multi-select-control">
    <div class="multi-select-field">
      <div class="multi-select-chips"></div>

      <button
        class="multi-select-trigger"
        type="button"
        aria-label="Choose skills"
        aria-expanded="false"
      >
        ${MULTI_SELECT_CHEVRON}
      </button>
    </div>

    <div
      class="multi-select-menu"
      role="group"
      aria-label="Available skills"
      hidden
    >
      ${MULTI_SELECT_OPTIONS.map((option, index) => `
        <label class="multi-select-option">
          <input
            type="checkbox"
            name="skills"
            value="${option.value}"
            ${index < 2 ? 'checked' : ''}
          />

          <span>${option.label}</span>
        </label>
      `).join('')}
    </div>
  </div>

  <span
    class="multi-select-count"
    role="status"
  >
    2 skills selected
  </span>
</div>
`

export const MULTI_SELECT_CSS = `
.multi-select {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.multi-select [hidden] {
  display: none !important;
}

.multi-select-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;
}

.multi-select-control {
  position: relative;

  width: 100%;
}

/* Field */

.multi-select-field {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 8px;

  width: 100%;
  min-height: 44px;
  padding: 6px 8px;

  background: #ffffff;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.multi-select-field:hover {
  border-color: #a1a1aa;
}

.multi-select-field:focus-within,
.multi-select-field:has(
  .multi-select-trigger[aria-expanded="true"]
) {
  border-color: #4f46e5;

  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

/* Selected chips */

.multi-select-chips {
  display: flex;
  align-items: center;
  flex: 1;
  flex-wrap: wrap;
  gap: 6px;

  min-width: 0;
}

.multi-select-chip {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  gap: 4px;

  max-width: 100%;
  padding: 3px 4px 3px 8px;

  background: #eef2ff;
  color: #4338ca;

  border: 1px solid #c7d2fe;
  border-radius: 4px;

  font-size: 0.75rem;
  font-weight: 500;
}

.multi-select-chip > span {
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.multi-select-remove {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 22px;
  height: 24px;
  padding: 0;

  background: transparent;
  color: #4338ca;

  border: none;
  border-radius: 3px;

  cursor: pointer;

  transition: background 150ms ease;
}

.multi-select-remove:hover {
  background: #c7d2fe;
}

.multi-select-placeholder {
  padding: 4px 6px;

  color: #71717a;

  font-size: 0.875rem;
}

/* Dropdown trigger */

.multi-select-trigger {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  align-self: stretch;

  width: 30px;
  min-height: 30px;
  padding: 0;

  background: transparent;
  color: #71717a;

  border: none;
  border-radius: 4px;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.multi-select-trigger:hover {
  background: #f4f4f5;
  color: #18181b;
}

.multi-select-trigger svg {
  transition: transform 180ms ease;
}

.multi-select-trigger[aria-expanded="true"] svg {
  transform: rotate(180deg);
}

/* Menu */

.multi-select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 20;

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 2px;

  max-height: 240px;
  padding: 4px;

  overflow-y: auto;
  overscroll-behavior: contain;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

  animation: multi-select-enter 150ms ease-out;
}

@keyframes multi-select-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Checkbox options */

.multi-select-option {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 10px;

  min-height: 36px;
  padding: 9px 10px;

  color: #18181b;

  border-radius: 4px;

  font-size: 0.8125rem;
  line-height: 1.4;

  cursor: pointer;
}

.multi-select-option:hover {
  background: #f4f4f5;
}

.multi-select-option:has(input:checked) {
  background: #eef2ff;
  color: #4338ca;
}

.multi-select-option:focus-within {
  outline: 1px solid #4f46e5;
  outline-offset: -1px;
}

.multi-select-option input {
  flex-shrink: 0;

  width: 16px;
  height: 16px;
  margin: 0;

  accent-color: #4f46e5;

  cursor: pointer;
}

/* Selection count */

.multi-select-count {
  color: #71717a;

  font-size: 0.75rem;
  line-height: 1.5;
}

.multi-select button:focus-visible,
.multi-select input:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .multi-select-menu {
    animation: none;
  }

  .multi-select-field,
  .multi-select-trigger,
  .multi-select-trigger svg,
  .multi-select-remove {
    transition: none;
  }
}
`

export const MULTI_SELECT_JS = `
(() => {
  let instance = 0;

  document.querySelectorAll('.multi-select').forEach(root => {
    const chips = root.querySelector('.multi-select-chips');
    const trigger = root.querySelector('.multi-select-trigger');
    const menu = root.querySelector('.multi-select-menu');
    const count = root.querySelector('.multi-select-count');

    const inputs = Array.from(
      root.querySelectorAll(
        '.multi-select-option input[type="checkbox"]'
      )
    );

    if (!chips || !trigger || !menu || !count) return;

    let menuId;

    do {
      menuId = 'multi-select-menu-' + (++instance);
    } while (document.getElementById(menuId));

    menu.id = menuId;

    trigger.setAttribute('aria-controls', menuId);

    let open = false;

    function getLabel(input) {
      return input.closest('label').textContent.trim();
    }

    function setOpen(value) {
      open = value;

      menu.hidden = !open;

      trigger.setAttribute('aria-expanded', String(open));
    }

    function renderChips() {
      const selected = inputs.filter(input => input.checked);

      chips.replaceChildren();

      if (!selected.length) {
        const placeholder = document.createElement('span');

        placeholder.className = 'multi-select-placeholder';
        placeholder.textContent = 'Select skills';

        chips.appendChild(placeholder);
      }

      selected.forEach(input => {
        const label = getLabel(input);

        const chip = document.createElement('span');
        chip.className = 'multi-select-chip';

        const text = document.createElement('span');
        text.textContent = label;

        const remove = document.createElement('button');

        remove.type = 'button';
        remove.className = 'multi-select-remove';
        remove.dataset.value = input.value;

        remove.setAttribute('aria-label', 'Remove ' + label);

        remove.innerHTML = ${JSON.stringify(MULTI_SELECT_REMOVE_ICON)};

        chip.append(text, remove);
        chips.appendChild(chip);
      });

      const message =
        selected.length +
        (selected.length === 1
          ? ' skill selected'
          : ' skills selected');

      if (count.textContent.trim() !== message) {
        count.textContent = message;
      }
    }

    trigger.addEventListener('click', () => {
      trigger.focus();

      setOpen(!open);
    });

    menu.addEventListener('change', renderChips);

    chips.addEventListener('click', event => {
      const remove = event.target.closest('.multi-select-remove');

      if (!remove) return;

      const input = inputs.find(
        input => input.value === remove.dataset.value
      );

      if (!input) return;

      // Move focus before removing the focused chip.
      trigger.focus();

      input.checked = false;

      input.dispatchEvent(
        new Event('change', { bubbles: true })
      );
    });

    root.addEventListener('keydown', event => {
      if (event.key === 'Escape' && open) {
        event.preventDefault();
        event.stopPropagation();

        setOpen(false);
        trigger.focus();
      }
    });

    root.addEventListener('focusout', event => {
      if (
        open &&
        !root.contains(event.relatedTarget)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener('click', event => {
      if (open && !root.contains(event.target)) {
        setOpen(false);
      }
    });

    const form = inputs[0]?.form;

    form?.addEventListener('reset', () => {
      setTimeout(renderChips, 0);
    });

    renderChips();
  });
})();
`

/* Angular preview */

let multiSelectInstance = 0

const MULTI_SELECT_PREVIEW_HTML = `
<div
  class="multi-select"
  (keydown)="onKeyDown($event, trigger)"
  (focusout)="onFocusOut($event)"
>
  <span class="multi-select-label">
    Skills
  </span>

  <div class="multi-select-control">
    <div class="multi-select-field">
      <div class="multi-select-chips">

        @for (option of selectedOptions(); track option.value) {
          <span class="multi-select-chip">
            <span>{{ option.label }}</span>

            <button
              type="button"
              class="multi-select-remove"
              [attr.aria-label]="'Remove ' + option.label"
              (click)="removeOption(option.value, trigger)"
            >
              ${MULTI_SELECT_REMOVE_ICON}
            </button>
          </span>
        } @empty {
          <span class="multi-select-placeholder">
            Select skills
          </span>
        }

      </div>

      <button
        #trigger
        class="multi-select-trigger"
        type="button"
        aria-label="Choose skills"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="menuId"
        (click)="toggleMenu(trigger)"
      >
        ${MULTI_SELECT_CHEVRON}
      </button>
    </div>

    <div
      class="multi-select-menu"
      role="group"
      aria-label="Available skills"
      [id]="menuId"
      [hidden]="!open()"
    >
      @for (option of options; track option.value) {
        <label class="multi-select-option">
          <input
            #checkbox
            type="checkbox"
            name="skills"
            [value]="option.value"
            [checked]="selectedValues().includes(option.value)"
            (change)="setSelected(option.value, checkbox.checked)"
          />

          <span>{{ option.label }}</span>
        </label>
      }
    </div>
  </div>

  <span
    class="multi-select-count"
    role="status"
  >
    {{ selectionCount() }}
  </span>
</div>
`

const MULTI_SELECT_PREVIEW_CSS = `
:host {
  display: block;

  width: min(100%, 300px);
  min-height: 350px;
}

:host-context([data-preview-environment="dark"])
  .multi-select-label {
    color: #ffffff;
}

:host-context([data-preview-environment="dark"])
  .multi-select-count {
    color: #a1a1aa;
}
`

@Component({
  selector: 'app-multi-select-preview',
  standalone: true,
  template: MULTI_SELECT_PREVIEW_HTML,
  styles: [
    MULTI_SELECT_CSS,
    MULTI_SELECT_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)'
  }
})
export class MultiSelectPreview {
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef)

  protected readonly menuId =
    'grimoire-multi-select-' + (++multiSelectInstance)

  protected readonly options = MULTI_SELECT_OPTIONS

  protected readonly open = signal(false)

  protected readonly selectedValues =
    signal<readonly string[]>([
      'angular',
      'typescript'
    ])

  protected readonly selectedOptions = computed(() =>
    this.options.filter(option =>
      this.selectedValues().includes(option.value)
    )
  )

  protected readonly selectionCount = computed(() => {
    const count = this.selectedValues().length

    return count + (
      count === 1
        ? ' skill selected'
        : ' skills selected'
    )
  })

  protected toggleMenu(trigger: HTMLButtonElement): void {
    trigger.focus()

    this.open.update(value => !value)
  }

  protected setSelected(
    value: string,
    checked: boolean
  ): void {
    this.selectedValues.update(current => {
      if (checked) {
        return current.includes(value)
          ? current
          : [...current, value]
      }

      return current.filter(item => item !== value)
    })
  }

  protected removeOption(
    value: string,
    trigger: HTMLButtonElement
  ): void {
    trigger.focus()

    this.setSelected(value, false)
  }

  protected onKeyDown(
    event: KeyboardEvent,
    trigger: HTMLButtonElement
  ): void {
    if (event.key === 'Escape' && this.open()) {
      event.preventDefault()
      event.stopPropagation()

      this.open.set(false)

      trigger.focus()
    }
  }

  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget

    if (
      !(next instanceof Node) ||
      !this.host.nativeElement.contains(next)
    ) {
      this.open.set(false)
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (
      this.open() &&
      event.target instanceof Node &&
      !this.host.nativeElement.contains(event.target)
    ) {
      this.open.set(false)
    }
  }
}

export const MULTI_SELECT_PRESET: ComponentPreset = {
  id: 'multi-select',
  name: 'Multi Select',
  description: 'A multiple-selection dropdown with removable chips, native checkboxes and a selection counter.',
  subcategoryIds: ['functional'],

  html: MULTI_SELECT_HTML,
  css: MULTI_SELECT_CSS,
  javascript: MULTI_SELECT_JS,
  previewComponent: MultiSelectPreview,

  previewMinHeight: 440,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text & Label', hex: '#18181B' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Menu Border', hex: '#E4E4E7' },
    { name: 'Hover Border', hex: '#A1A1AA' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Focus & Checkbox', hex: '#4F46E5' },
    { name: 'Focus Ring', hex: '#4F46E526' },
    { name: 'Chip Background', hex: '#EEF2FF' },
    { name: 'Chip Border & Hover', hex: '#C7D2FE' },
    { name: 'Selected Text', hex: '#4338CA' },
    { name: 'Option Hover', hex: '#F4F4F5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Menu Border', hex: '#E4E4E7' },
      { name: 'Hover Border & Counter', hex: '#A1A1AA' },
      { name: 'Muted Text', hex: '#71717A' },
      { name: 'Focus & Checkbox', hex: '#4F46E5' },
      { name: 'Focus Ring', hex: '#4F46E526' },
      { name: 'Chip Background', hex: '#EEF2FF' },
      { name: 'Chip Border & Hover', hex: '#C7D2FE' },
      { name: 'Selected Text', hex: '#4338CA' },
      { name: 'Option Hover', hex: '#F4F4F5' }
    ]
  }
}