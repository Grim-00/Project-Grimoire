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

const SEARCHABLE_SELECT_OPTIONS = [
  { value: 'angular', label: 'Angular' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
  { value: 'nextjs', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' }
] as const

const SEARCHABLE_SELECT_ICON = `
<svg
  class="searchable-select-icon"
  width="18" height="18"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <circle cx="11" cy="11" r="7" />
  <path d="m16 16 4 4" />
</svg>
`

export const SEARCHABLE_SELECT_HTML = `
<div class="searchable-select">
  <label class="searchable-select-field">
    <span class="searchable-select-label">
      Framework
    </span>

    <span class="searchable-select-control">
      <input
        class="searchable-select-input"
        type="text"
        role="combobox"
        aria-label="Framework"
        aria-autocomplete="list"
        aria-expanded="false"
        aria-haspopup="listbox"
        placeholder="Search framework..."
        autocomplete="off"
      />

      ${SEARCHABLE_SELECT_ICON}
    </span>
  </label>

  <div class="searchable-select-panel" hidden>
    <div
      class="searchable-select-options"
      role="listbox"
      aria-label="Frameworks"
    >
      ${SEARCHABLE_SELECT_OPTIONS.map(option => `
        <div
          class="searchable-select-option"
          role="option"
          data-value="${option.value}"
          aria-selected="false"
        >
          ${option.label}
        </div>
      `).join('')}
    </div>

    <p
      class="searchable-select-empty"
      role="status"
      hidden
    >
      No results found
    </p>
  </div>

  <input type="hidden" name="framework" value="" />
</div>
`

export const SEARCHABLE_SELECT_CSS = `
.searchable-select {
  position: relative;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.searchable-select [hidden] {
  display: none !important;
}

.searchable-select-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.searchable-select-label {
  color: #18181b;

  font-size: 0.875rem;
  font-weight: 500;
}

.searchable-select-control {
  position: relative;

  display: block;

  width: 100%;
}

/* Input */

.searchable-select-input {
  box-sizing: border-box;

  width: 100%;
  height: 44px;
  padding: 0 14px 0 40px;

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

.searchable-select-input::placeholder {
  color: #71717a;
}

.searchable-select-input:hover {
  border-color: #a1a1aa;
}

.searchable-select-input:focus {
  outline: none;

  border-color: #4f46e5;

  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

.searchable-select-icon {
  position: absolute;
  top: 50%;
  left: 13px;

  color: #71717a;

  transform: translateY(-50%);

  pointer-events: none;
}

/* Dropdown panel */

.searchable-select-panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 20;

  box-sizing: border-box;

  padding: 4px;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

  animation: searchable-select-enter 150ms ease-out;
}

.searchable-select-options {
  max-height: 216px;

  overflow-y: auto;
  overscroll-behavior: contain;
}

@keyframes searchable-select-enter {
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

.searchable-select-option {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  min-height: 36px;
  padding: 9px 10px;

  color: #18181b;

  border-radius: 4px;

  font-size: 0.8125rem;
  line-height: 1.4;

  cursor: pointer;
}

.searchable-select-option:hover {
  background: #f4f4f5;
}

.searchable-select-option[data-active="true"] {
  background: #eef2ff;
  color: #4338ca;

  outline: 1px solid #c7d2fe;
  outline-offset: -1px;
}

.searchable-select-option[data-selected="true"] {
  color: #4338ca;

  font-weight: 600;
}

.searchable-select-option[data-selected="true"]::after {
  content: '';

  flex-shrink: 0;

  width: 6px;
  height: 11px;

  margin-right: 4px;

  border-right: 2px solid #4f46e5;
  border-bottom: 2px solid #4f46e5;

  transform: rotate(45deg);
}

/* Empty state */

.searchable-select-empty {
  margin: 0;
  padding: 16px 10px;

  color: #71717a;

  font-size: 0.8125rem;

  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .searchable-select-input {
    transition: none;
  }

  .searchable-select-panel {
    animation: none;
  }
}

@media (forced-colors: active) {
  .searchable-select-input:focus {
    outline: 2px solid Highlight;
  }

  .searchable-select-option[data-active="true"] {
    outline: 2px solid Highlight;
  }
}
`

export const SEARCHABLE_SELECT_JS = `
(() => {
  let instance = 0;

  document.querySelectorAll('.searchable-select').forEach(root => {
    const input = root.querySelector('.searchable-select-input');
    const hiddenInput = root.querySelector('input[type="hidden"]');
    const panel = root.querySelector('.searchable-select-panel');
    const listbox = root.querySelector('.searchable-select-options');
    const empty = root.querySelector('.searchable-select-empty');

    const options = Array.from(
      root.querySelectorAll('.searchable-select-option')
    );

    if (!input || !hiddenInput || !panel || !listbox || !empty) {
      return;
    }

    let menuId;

    do {
      menuId = 'searchable-select-' + (++instance);
    } while (document.getElementById(menuId));

    listbox.id = menuId;
    input.setAttribute('aria-controls', menuId);

    options.forEach((option, index) => {
      option.id = menuId + '-option-' + index;
    });

    let open = false;
    let selectedValue = hiddenInput.value;
    let filteredOptions = [...options];
    let activeIndex = -1;

    function getLabel(option) {
      return option.textContent.trim();
    }

    function getSelectedLabel() {
      const selected = options.find(
        option => option.dataset.value === selectedValue
      );

      return selected ? getLabel(selected) : '';
    }

    function render() {
      panel.hidden = !open;

      input.setAttribute('aria-expanded', String(open));

      const active = filteredOptions[activeIndex];

      if (open && active) {
        input.setAttribute('aria-activedescendant', active.id);
      } else {
        input.removeAttribute('aria-activedescendant');
      }

      options.forEach(option => {
        const isActive = open && option === active;
        const isSelected = option.dataset.value === selectedValue;

        option.hidden = !filteredOptions.includes(option);

        option.dataset.active = String(isActive);
        option.dataset.selected = String(isSelected);

        option.setAttribute(
          'aria-selected',
          String(open ? isActive : isSelected)
        );
      });

      empty.hidden = filteredOptions.length !== 0;
    }

    function revealActive() {
      filteredOptions[activeIndex]?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest'
      });
    }

    function openMenu() {
      if (open) return;

      open = true;
      filteredOptions = [...options];

      activeIndex = options.findIndex(
        option => option.dataset.value === selectedValue
      );

      render();
      revealActive();
    }

    function closeMenu() {
      open = false;
      activeIndex = -1;

      input.value = getSelectedLabel();

      render();
    }

    function filterOptions() {
      const query = input.value.trim().toLowerCase();

      filteredOptions = options.filter(option =>
        getLabel(option).toLowerCase().includes(query)
      );

      activeIndex = -1;
      open = true;

      render();
    }

    function moveActive(direction) {
      if (!filteredOptions.length) return;

      activeIndex = activeIndex === -1
        ? (direction > 0 ? 0 : filteredOptions.length - 1)
        : Math.max(
            0,
            Math.min(
              activeIndex + direction,
              filteredOptions.length - 1
            )
          );

      render();
      revealActive();
    }

    function selectOption(option) {
      if (!option) return;

      const next = option.dataset.value;
      const changed = selectedValue !== next;

      selectedValue = next;
      hiddenInput.value = selectedValue;

      closeMenu();

      if (changed) {
        hiddenInput.dispatchEvent(
          new Event('change', { bubbles: true })
        );
      }
    }

    input.addEventListener('focus', openMenu);
    input.addEventListener('click', openMenu);
    input.addEventListener('input', filterOptions);
    input.addEventListener('blur', closeMenu);

    input.addEventListener('keydown', event => {
      if (
        event.isComposing ||
        event.ctrlKey ||
        event.metaKey
      ) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();

          if (!open) openMenu();

          moveActive(1);
          break;

        case 'ArrowUp':
          event.preventDefault();

          if (!open) openMenu();

          moveActive(-1);
          break;

        case 'Enter':
          if (open) {
            event.preventDefault();

            selectOption(filteredOptions[activeIndex]);
          }

          break;

        case 'Escape':
          if (open) {
            event.preventDefault();
            event.stopPropagation();

            closeMenu();
          }

          break;

        case 'Tab':
          closeMenu();
          break;
      }
    });

    options.forEach(option => {
      option.addEventListener('mousedown', event => {
        event.preventDefault();
      });

      option.addEventListener('click', () => {
        input.focus();
        selectOption(option);
      });
    });

    closeMenu();
  });
})();
`

/* Angular preview */

let searchableSelectInstance = 0

const SEARCHABLE_SELECT_PREVIEW_HTML = `
<div class="searchable-select">
  <label class="searchable-select-field">
    <span class="searchable-select-label">
      Framework
    </span>

    <span class="searchable-select-control">
      <input
        #searchInput
        class="searchable-select-input"
        type="text"
        role="combobox"
        aria-label="Framework"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        placeholder="Search framework..."
        autocomplete="off"
        [value]="query()"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="menuId"
        [attr.aria-activedescendant]="activeOptionId()"
        (focus)="openMenu()"
        (click)="openMenu()"
        (input)="onSearch(searchInput.value)"
        (keydown)="onKeyDown($event)"
        (blur)="closeMenu()"
      />

      ${SEARCHABLE_SELECT_ICON}
    </span>
  </label>

  <div
    class="searchable-select-panel"
    [hidden]="!open()"
  >
    <div
      class="searchable-select-options"
      role="listbox"
      aria-label="Frameworks"
      [id]="menuId"
    >
      @for (
        option of filteredOptions();
        track option.value;
        let i = $index
      ) {
        <div
          class="searchable-select-option"
          role="option"
          [id]="optionId(option.value)"
          [attr.data-active]="open() && activeIndex() === i"
          [attr.data-selected]="selectedValue() === option.value"
          [attr.aria-selected]="
            open()
              ? activeIndex() === i
              : selectedValue() === option.value
          "
          (mousedown)="$event.preventDefault()"
          (click)="selectOption(option.value, searchInput)"
        >
          {{ option.label }}
        </div>
      }
    </div>

    <p
      class="searchable-select-empty"
      role="status"
      [hidden]="filteredOptions().length !== 0"
    >
      No results found
    </p>
  </div>

  <input
    type="hidden"
    name="framework"
    [value]="selectedValue() ?? ''"
  />
</div>
`

const SEARCHABLE_SELECT_PREVIEW_CSS = `
:host {
  display: block;

  width: min(100%, 300px);
  min-height: 310px;
}

:host-context([data-preview-environment="dark"])
  .searchable-select-label {
    color: #ffffff;
}
`

@Component({
  selector: 'app-searchable-select-preview',
  standalone: true,
  template: SEARCHABLE_SELECT_PREVIEW_HTML,
  styles: [
    SEARCHABLE_SELECT_CSS,
    SEARCHABLE_SELECT_PREVIEW_CSS
  ],
})
export class SearchableSelectPreview {
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef)

  private readonly injector = inject(Injector)

  protected readonly menuId =
    'grimoire-searchable-' + (++searchableSelectInstance)

  protected readonly options = SEARCHABLE_SELECT_OPTIONS

  protected readonly query = signal('')
  protected readonly selectedValue = signal<string | null>(null)

  protected readonly open = signal(false)
  protected readonly activeIndex = signal(-1)

  private readonly filterText = signal('')

  protected readonly selectedOption = computed(() =>
    this.options.find(
      option => option.value === this.selectedValue()
    )
  )

  protected readonly filteredOptions = computed(() => {
    const query = this.filterText().trim().toLowerCase()

    return this.options.filter(option =>
      option.label.toLowerCase().includes(query)
    )
  })

  protected readonly activeOptionId = computed(() => {
    if (!this.open()) return null

    const option = this.filteredOptions()[this.activeIndex()]

    return option ? this.optionId(option.value) : null
  })

  protected optionId(value: string): string {
    return this.menuId + '-option-' + value
  }

  protected openMenu(): void {
    if (this.open()) return

    this.filterText.set('')
    this.open.set(true)

    this.activeIndex.set(
      this.options.findIndex(
        option => option.value === this.selectedValue()
      )
    )

    this.revealActive()
  }

  protected closeMenu(): void {
    this.open.set(false)
    this.activeIndex.set(-1)

    this.query.set(this.selectedOption()?.label ?? '')
  }

  protected onSearch(value: string): void {
    this.query.set(value)
    this.filterText.set(value)

    this.activeIndex.set(-1)
    this.open.set(true)
  }

  protected selectOption(
    value: string,
    input?: HTMLInputElement
  ): void {
    const option = this.options.find(
      option => option.value === value
    )

    if (!option) return

    input?.focus()

    this.selectedValue.set(option.value)

    this.closeMenu()
  }

  private moveActive(direction: number): void {
    const length = this.filteredOptions().length

    if (length === 0) return

    const current = this.activeIndex()

    const next = current === -1
      ? (direction > 0 ? 0 : length - 1)
      : Math.max(
          0,
          Math.min(current + direction, length - 1)
        )

    this.activeIndex.set(next)

    this.revealActive()
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (
      event.isComposing ||
      event.ctrlKey ||
      event.metaKey
    ) return

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()

        if (!this.open()) this.openMenu()

        this.moveActive(1)
        break

      case 'ArrowUp':
        event.preventDefault()

        if (!this.open()) this.openMenu()

        this.moveActive(-1)
        break

      case 'Enter':
        if (this.open()) {
          event.preventDefault()

          const option =
            this.filteredOptions()[this.activeIndex()]

          if (option) {
            this.selectOption(option.value)
          }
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
        this.closeMenu()
        break
    }
  }

  private revealActive(): void {
    afterNextRender(() => {
      const id = this.activeOptionId()

      if (!id) return

      this.host.nativeElement
        .querySelector<HTMLElement>('#' + id)
        ?.scrollIntoView({
          block: 'nearest',
          inline: 'nearest'
        })
    }, {
      injector: this.injector
    })
  }
}

export const SEARCHABLE_SELECT_PRESET: ComponentPreset = {
  id: 'searchable-select',
  name: 'Searchable Select',
  description: 'A searchable combobox with dynamic filtering, keyboard navigation and a confirmed selection.',
  subcategoryIds: ['functional'],

  html: SEARCHABLE_SELECT_HTML,
  css: SEARCHABLE_SELECT_CSS,
  javascript: SEARCHABLE_SELECT_JS,
  previewComponent: SearchableSelectPreview,

  previewMinHeight: 390,
  defaultPreviewEnvironmentId: 'light',

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text & Label', hex: '#18181B' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Menu Border', hex: '#E4E4E7' },
    { name: 'Hover Border', hex: '#A1A1AA' },
    { name: 'Placeholder & Icon', hex: '#71717A' },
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
      { name: 'Placeholder & Icon', hex: '#71717A' },
      { name: 'Focus & Checkmark', hex: '#4F46E5' },
      { name: 'Focus Ring', hex: '#4F46E526' },
      { name: 'Active Background', hex: '#EEF2FF' },
      { name: 'Active Outline', hex: '#C7D2FE' },
      { name: 'Selected Text', hex: '#4338CA' },
      { name: 'Option Hover', hex: '#F4F4F5' }
    ]
  }
}