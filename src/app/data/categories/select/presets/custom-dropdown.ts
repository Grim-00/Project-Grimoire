import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'

const CUSTOM_DROPDOWN_OPTIONS = [
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'java', label: 'Java' },
  { value: 'python', label: 'Python' },
  { value: 'rust', label: 'Rust' }
] as const

const CUSTOM_DROPDOWN_CHEVRON = `
<svg
  class="custom-dropdown-chevron"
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

export const CUSTOM_DROPDOWN_HTML = `
<div class="custom-dropdown">
  <span class="custom-dropdown-label">
    Programming language
  </span>

  <div class="custom-dropdown-control">
    <div
      class="custom-dropdown-trigger"
      role="combobox"
      tabindex="0"
      aria-label="Programming language"
      aria-haspopup="listbox"
      aria-expanded="false"
    >
      <span class="custom-dropdown-value">
        TypeScript
      </span>

      ${CUSTOM_DROPDOWN_CHEVRON}
    </div>

    <div
      class="custom-dropdown-menu"
      role="listbox"
      aria-label="Programming languages"
      hidden
    >
      ${CUSTOM_DROPDOWN_OPTIONS.map((option, index) => `
        <div
          class="custom-dropdown-option"
          role="option"
          data-value="${option.value}"
          data-selected="${index === 0}"
          aria-selected="${index === 0}"
        >
          ${option.label}
        </div>
      `).join('')}
    </div>
  </div>

  <input
    type="hidden"
    name="language"
    value="typescript"
  />
</div>
`

export const CUSTOM_DROPDOWN_CSS = `
.custom-dropdown {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.custom-dropdown-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;
}

.custom-dropdown-control {
  position: relative;

  width: 100%;
}

/* Trigger */

.custom-dropdown-trigger {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  width: 100%;
  min-height: 44px;
  padding: 10px 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-size: 0.875rem;

  cursor: pointer;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.custom-dropdown-value {
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.custom-dropdown-trigger:hover {
  border-color: #a1a1aa;
}

.custom-dropdown-trigger:focus,
.custom-dropdown-trigger[aria-expanded="true"] {
  outline: none;

  border-color: #4f46e5;

  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

.custom-dropdown-chevron {
  flex-shrink: 0;

  color: #71717a;

  transition: transform 180ms ease;
}

.custom-dropdown-trigger[aria-expanded="true"]
  .custom-dropdown-chevron {
    transform: rotate(180deg);
}

/* Dropdown menu */

.custom-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 20;

  box-sizing: border-box;

  max-height: 240px;
  padding: 4px;

  overflow-y: auto;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

  animation: custom-dropdown-enter 150ms ease-out;
}

.custom-dropdown-menu[hidden] {
  display: none;
}

@keyframes custom-dropdown-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Options */

.custom-dropdown-option {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  min-height: 36px;
  padding: 9px 10px;

  color: #18181b;

  border-radius: 4px;

  font-size: 0.8125rem;
  line-height: 1.4;

  cursor: pointer;

  overflow-wrap: anywhere;
}

.custom-dropdown-option:hover {
  background: #f4f4f5;
}

.custom-dropdown-option[data-active="true"] {
  background: #eef2ff;
  color: #4338ca;

  outline: 1px solid #c7d2fe;
  outline-offset: -1px;
}

.custom-dropdown-option[data-selected="true"] {
  color: #4338ca;

  font-weight: 600;
}

/* Checkmark */

.custom-dropdown-option[data-selected="true"]::after {
  content: '';

  flex-shrink: 0;

  width: 6px;
  height: 11px;

  margin-right: 4px;

  border-right: 2px solid #4f46e5;
  border-bottom: 2px solid #4f46e5;

  transform: rotate(45deg);
}

@media (prefers-reduced-motion: reduce) {
  .custom-dropdown-menu {
    animation: none;
  }

  .custom-dropdown-trigger,
  .custom-dropdown-chevron {
    transition: none;
  }
}

@media (forced-colors: active) {
  .custom-dropdown-trigger:focus {
    outline: 2px solid Highlight;
  }

  .custom-dropdown-option[data-active="true"] {
    outline: 2px solid Highlight;
  }
}
`

export const CUSTOM_DROPDOWN_JS = `
(() => {
  let instance = 0;

  document.querySelectorAll('.custom-dropdown').forEach(root => {
    const trigger = root.querySelector('.custom-dropdown-trigger');
    const menu = root.querySelector('.custom-dropdown-menu');
    const value = root.querySelector('.custom-dropdown-value');
    const input = root.querySelector('input[type="hidden"]');

    const options = Array.from(
      root.querySelectorAll('.custom-dropdown-option')
    );

    if (!trigger || !menu || !value || !input || !options.length) {
      return;
    }

    let menuId;

    do {
      menuId = 'custom-dropdown-menu-' + (++instance);
    } while (document.getElementById(menuId));

    menu.id = menuId;

    trigger.setAttribute('aria-controls', menuId);

    options.forEach((option, index) => {
      option.id = menuId + '-option-' + index;
    });

    let open = false;

    let selectedIndex = Math.max(
      0,
      options.findIndex(option => option.dataset.value === input.value)
    );

    let activeIndex = selectedIndex;

    let search = '';
    let lastKeyTime = 0;

    function render() {
      menu.hidden = !open;

      trigger.setAttribute('aria-expanded', String(open));

      if (open) {
        trigger.setAttribute(
          'aria-activedescendant',
          options[activeIndex].id
        );
      } else {
        trigger.removeAttribute('aria-activedescendant');
      }

      value.textContent = options[selectedIndex].textContent.trim();

      input.value = options[selectedIndex].dataset.value;

      options.forEach((option, index) => {
        option.dataset.selected = String(index === selectedIndex);
        option.dataset.active = String(open && index === activeIndex);

        option.setAttribute(
          'aria-selected',
          String(index === (open ? activeIndex : selectedIndex))
        );
      });
    }

    function revealActive() {
      options[activeIndex].scrollIntoView({
        block: 'nearest',
        inline: 'nearest'
      });
    }

    function openMenu(index = selectedIndex) {
      activeIndex = index;
      open = true;

      render();
      revealActive();
    }

    function closeMenu() {
      open = false;
      activeIndex = selectedIndex;
      search = '';

      render();
    }

    function setActive(index) {
      activeIndex = Math.max(
        0,
        Math.min(index, options.length - 1)
      );

      render();
      revealActive();
    }

    function selectOption(index) {
      const changed = selectedIndex !== index;

      selectedIndex = index;

      closeMenu();

      if (changed) {
        input.dispatchEvent(
          new Event('change', { bubbles: true })
        );
      }
    }

    function typeahead(key) {
      const now = Date.now();

      if (now - lastKeyTime > 700) {
        search = '';
      }

      lastKeyTime = now;

      search += key.toLowerCase();

      const repeated = [...search].every(
        character => character === search[0]
      );

      const prefix = repeated ? search[0] : search;

      for (let offset = 0; offset < options.length; offset++) {
        const index = repeated
          ? (activeIndex + offset + 1) % options.length
          : offset;

        const label = options[index].textContent
          .trim()
          .toLowerCase();

        if (label.startsWith(prefix)) {
          setActive(index);
          break;
        }
      }
    }

    trigger.addEventListener('click', () => {
      trigger.focus();

      if (open) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    trigger.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();

          if (!open) openMenu();
          else if (!event.altKey) setActive(activeIndex + 1);

          break;

        case 'ArrowUp':
          event.preventDefault();

          if (!open) openMenu(0);
          else if (event.altKey) selectOption(activeIndex);
          else setActive(activeIndex - 1);

          break;

        case 'Home':
        case 'PageUp':
          event.preventDefault();

          if (!open) openMenu(0);
          else setActive(0);

          break;

        case 'End':
        case 'PageDown':
          event.preventDefault();

          if (!open) openMenu(options.length - 1);
          else setActive(options.length - 1);

          break;

        case 'Enter':
        case ' ':
          event.preventDefault();

          if (open) selectOption(activeIndex);
          else openMenu();

          break;

        case 'Escape':
          if (open) {
            event.preventDefault();
            event.stopPropagation();

            closeMenu();
          }

          break;

        case 'Tab':
          if (open) selectOption(activeIndex);
          break;

        default:
          if (event.key.length === 1 && !event.altKey) {
            event.preventDefault();

            if (!open) openMenu();

            typeahead(event.key);
          }
      }
    });

    options.forEach((option, index) => {
      option.addEventListener('mousedown', event => {
        event.preventDefault();
      });

      option.addEventListener('click', () => {
        trigger.focus();
        selectOption(index);
      });
    });

    trigger.addEventListener('blur', () => {
      if (open) selectOption(activeIndex);
    });

    document.addEventListener('click', event => {
      if (open && !root.contains(event.target)) {
        selectOption(activeIndex);
      }
    });

    render();
  });
})();
`

/* Angular preview */

let customDropdownInstance = 0

const CUSTOM_DROPDOWN_PREVIEW_HTML = `
<div class="custom-dropdown">
  <span class="custom-dropdown-label">
    Programming language
  </span>

  <div class="custom-dropdown-control">
    <div
      #trigger
      class="custom-dropdown-trigger"
      role="combobox"
      tabindex="0"
      aria-label="Programming language"
      aria-haspopup="listbox"
      [attr.aria-controls]="menuId"
      [attr.aria-expanded]="open()"
      [attr.aria-activedescendant]="
        open() ? optionId(activeIndex()) : null
      "
      (click)="toggleMenu(trigger)"
      (keydown)="onKeyDown($event)"
      (blur)="commitActive()"
    >
      <span class="custom-dropdown-value">
        {{ selectedOption().label }}
      </span>

      ${CUSTOM_DROPDOWN_CHEVRON}
    </div>

    <div
      class="custom-dropdown-menu"
      role="listbox"
      aria-label="Programming languages"
      [id]="menuId"
      [hidden]="!open()"
    >
      @for (option of options; track option.value; let i = $index) {
        <div
          class="custom-dropdown-option"
          role="option"
          [id]="optionId(i)"
          [attr.data-selected]="selectedIndex() === i"
          [attr.data-active]="open() && activeIndex() === i"
          [attr.aria-selected]="
            (open() ? activeIndex() : selectedIndex()) === i
          "
          (mousedown)="$event.preventDefault()"
          (click)="selectOption(i, trigger)"
        >
          {{ option.label }}
        </div>
      }
    </div>
  </div>

  <input
    type="hidden"
    name="language"
    [value]="selectedOption().value"
  />
</div>
`

const CUSTOM_DROPDOWN_PREVIEW_CSS = `
:host {
  display: block;

  width: min(100%, 300px);
  min-height: 290px;
}

:host-context([data-preview-environment="dark"])
  .custom-dropdown-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-custom-dropdown-preview',
  standalone: true,
  template: CUSTOM_DROPDOWN_PREVIEW_HTML,
  styles: [
    CUSTOM_DROPDOWN_CSS,
    CUSTOM_DROPDOWN_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)'
  }
})
export class CustomDropdownPreview {
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef)

  private readonly injector = inject(Injector)

  protected readonly options = CUSTOM_DROPDOWN_OPTIONS

  protected readonly menuId =
    'grimoire-dropdown-' + (++customDropdownInstance)

  protected readonly open = signal(false)
  protected readonly selectedIndex = signal(0)
  protected readonly activeIndex = signal(0)

  protected readonly selectedOption = computed(
    () => this.options[this.selectedIndex()]
  )

  private search = ''
  private lastKeyTime = 0

  protected optionId(index: number): string {
    return this.menuId + '-option-' + index
  }

  protected toggleMenu(trigger: HTMLElement): void {
    trigger.focus()

    if (this.open()) {
      this.closeMenu()
    } else {
      this.openMenu()
    }
  }

  private openMenu(index = this.selectedIndex()): void {
    this.activeIndex.set(index)
    this.open.set(true)

    this.revealActive()
  }

  private closeMenu(): void {
    this.open.set(false)
    this.activeIndex.set(this.selectedIndex())

    this.search = ''
  }

  private setActive(index: number): void {
    const next = Math.max(
      0,
      Math.min(index, this.options.length - 1)
    )

    this.activeIndex.set(next)

    this.revealActive()
  }

  protected selectOption(
    index: number,
    trigger?: HTMLElement
  ): void {
    this.selectedIndex.set(index)

    this.closeMenu()

    trigger?.focus()
  }

  protected commitActive(): void {
    if (this.open()) {
      this.selectOption(this.activeIndex())
    }
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey) return

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()

        if (!this.open()) {
          this.openMenu()
        } else if (!event.altKey) {
          this.setActive(this.activeIndex() + 1)
        }

        break

      case 'ArrowUp':
        event.preventDefault()

        if (!this.open()) {
          this.openMenu(0)
        } else if (event.altKey) {
          this.commitActive()
        } else {
          this.setActive(this.activeIndex() - 1)
        }

        break

      case 'Home':
      case 'PageUp':
        event.preventDefault()

        if (!this.open()) {
          this.openMenu(0)
        } else {
          this.setActive(0)
        }

        break

      case 'End':
      case 'PageDown':
        event.preventDefault()

        if (!this.open()) {
          this.openMenu(this.options.length - 1)
        } else {
          this.setActive(this.options.length - 1)
        }

        break

      case 'Enter':
      case ' ':
        event.preventDefault()

        if (this.open()) {
          this.commitActive()
        } else {
          this.openMenu()
        }

        break

      case 'Escape':
        if (this.open()) {
          event.preventDefault()
          event.stopPropagation()

          this.closeMenu()
        }

        break

      case 'Tab':
        this.commitActive()
        break

      default:
        if (event.key.length === 1 && !event.altKey) {
          event.preventDefault()

          if (!this.open()) {
            this.openMenu()
          }

          this.typeahead(event.key)
        }
    }
  }

  private typeahead(key: string): void {
    const now = Date.now()

    if (now - this.lastKeyTime > 700) {
      this.search = ''
    }

    this.lastKeyTime = now

    this.search += key.toLowerCase()

    const repeated = [...this.search].every(
      character => character === this.search[0]
    )

    const prefix = repeated
      ? this.search[0]
      : this.search

    for (
      let offset = 0;
      offset < this.options.length;
      offset++
    ) {
      const index = repeated
        ? (this.activeIndex() + offset + 1) % this.options.length
        : offset

      const label = this.options[index].label.toLowerCase()

      if (label.startsWith(prefix)) {
        this.setActive(index)
        break
      }
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (
      this.open() &&
      event.target instanceof Node &&
      !this.host.nativeElement.contains(event.target)
    ) {
      this.commitActive()
    }
  }

  private revealActive(): void {
    afterNextRender(() => {
      if (!this.open()) return

      const element = this.host.nativeElement
        .querySelector<HTMLElement>(
          '#' + this.optionId(this.activeIndex())
        )

      element?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest'
      })
    }, {
      injector: this.injector
    })
  }
}

export const CUSTOM_DROPDOWN_PRESET: ComponentPreset = {
  id: 'custom-dropdown',
  name: 'Custom Dropdown',
  description: 'A customizable single-select dropdown with keyboard navigation, typeahead and an overlay listbox.',
  subcategoryIds: ['essential', 'functional'],

  html: CUSTOM_DROPDOWN_HTML,
  css: CUSTOM_DROPDOWN_CSS,
  javascript: CUSTOM_DROPDOWN_JS,
  previewComponent: CustomDropdownPreview,

  previewMinHeight: 360,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text & Label', hex: '#18181B' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Menu Border', hex: '#E4E4E7' },
    { name: 'Hover Border', hex: '#A1A1AA' },
    { name: 'Chevron', hex: '#71717A' },
    { name: 'Focus & Checkmark', hex: '#4F46E5' },
    { name: 'Focus Ring', hex: '#4F46E526' },
    { name: 'Active Background', hex: '#EEF2FF' },
    { name: 'Active Outline', hex: '#C7D2FE' },
    { name: 'Selected Text', hex: '#4338CA' },
    { name: 'Option Hover', hex: '#F4F4F5' }
  ],

  previewColorOverrides: {
    dark: [
      { name: 'Background & Label', hex: '#FFFFFF' },
      { name: 'Text', hex: '#18181B' },
      { name: 'Border', hex: '#D4D4D8' },
      { name: 'Menu Border', hex: '#E4E4E7' },
      { name: 'Hover Border', hex: '#A1A1AA' },
      { name: 'Chevron', hex: '#71717A' },
      { name: 'Focus & Checkmark', hex: '#4F46E5' },
      { name: 'Focus Ring', hex: '#4F46E526' },
      { name: 'Active Background', hex: '#EEF2FF' },
      { name: 'Active Outline', hex: '#C7D2FE' },
      { name: 'Selected Text', hex: '#4338CA' },
      { name: 'Option Hover', hex: '#F4F4F5' }
    ]
  }
}