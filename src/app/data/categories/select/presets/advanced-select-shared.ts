import {
    ElementRef,
    Injector,
    afterNextRender,
    computed,
    signal
} from '@angular/core'

export interface AdvancedSelectOption {
    readonly value: string
    readonly label: string
    readonly description?: string
    readonly icon?: string
}

export interface AdvancedSelectGroup {
    readonly label?: string
    readonly options: readonly AdvancedSelectOption[]
}

export interface AdvancedSelectConfig {
    readonly label: string
    readonly name: string
    readonly placeholder: string
    readonly groups: readonly AdvancedSelectGroup[]
    readonly defaultValue: string
}

const CHEVRON = `
<svg
  class="advanced-select-chevron"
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

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

function iconHtml(path: string, className: string): string {
    return `
    <svg
      class="${className}"
      width="20" height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      ${path ? '' : 'hidden'}
    >
      <path d="${escapeHtml(path)}" />
    </svg>
  `
}

function renderOption(
    option: AdvancedSelectOption,
    selectedValue: string
): string {
    const selected = option.value === selectedValue

    return `
    <div
      class="advanced-select-option"
      role="option"
      data-value="${escapeHtml(option.value)}"
      data-label="${escapeHtml(option.label)}"
      data-icon="${escapeHtml(option.icon ?? '')}"
      data-selected="${selected}"
      aria-selected="${selected}"
    >
      ${option.icon
            ? iconHtml(option.icon, 'advanced-select-option-icon')
            : ''}

      <span class="advanced-select-option-content">
        <span>${escapeHtml(option.label)}</span>

        ${option.description
            ? `
            <span class="advanced-select-description">
              ${escapeHtml(option.description)}
            </span>
          `
            : ''}
      </span>
    </div>
  `
}

export function buildAdvancedSelectHtml(
    config: AdvancedSelectConfig
): string {
    const selected = config.groups
        .flatMap(group => group.options)
        .find(option => option.value === config.defaultValue)

    return `
<div
  class="advanced-select"
  data-placeholder="${escapeHtml(config.placeholder)}"
>
  <span class="advanced-select-label">
    ${escapeHtml(config.label)}
  </span>

  <div class="advanced-select-control">
    <div
      class="advanced-select-trigger"
      role="combobox"
      tabindex="0"
      aria-label="${escapeHtml(config.label)}"
      aria-haspopup="listbox"
      aria-expanded="false"
    >
      ${iconHtml(
        selected?.icon ?? '',
        'advanced-select-trigger-icon'
    )}

      <span
        class="advanced-select-value"
        data-placeholder="${!selected}"
      >
        ${escapeHtml(selected?.label ?? config.placeholder)}
      </span>

      ${CHEVRON}
    </div>

    <div
      class="advanced-select-menu"
      role="listbox"
      aria-label="${escapeHtml(config.label)}"
      hidden
    >
      ${config.groups.map(group => {
        const options = group.options.map(option =>
            renderOption(option, config.defaultValue)
        ).join('')

        if (!group.label) return options

        return `
          <div
            class="advanced-select-group"
            role="group"
            aria-label="${escapeHtml(group.label)}"
          >
            <div
              class="advanced-select-group-label"
              aria-hidden="true"
            >
              ${escapeHtml(group.label)}
            </div>

            ${options}
          </div>
        `
    }).join('')}
    </div>
  </div>

  <input
    type="hidden"
    name="${escapeHtml(config.name)}"
    value="${escapeHtml(selected?.value ?? '')}"
  />
</div>
`
}

export const ADVANCED_SELECT_CSS = `
.advanced-select {
  display: flex;
  flex-direction: column;
  gap: 8px;

  width: 100%;
  max-width: 300px;

  font-family: system-ui, sans-serif;
}

.advanced-select [hidden] {
  display: none !important;
}

.advanced-select-label {
  color: #18181b;
  font-size: 0.875rem;
  font-weight: 500;
}

.advanced-select-control {
  position: relative;
  width: 100%;
}

/* Trigger */

.advanced-select-trigger {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 10px;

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

.advanced-select-trigger:hover {
  border-color: #a1a1aa;
}

.advanced-select-trigger:focus,
.advanced-select-trigger[aria-expanded="true"] {
  outline: none;

  border-color: #4f46e5;

  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

.advanced-select-value {
  flex: 1;
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.advanced-select-value[data-placeholder="true"] {
  color: #71717a;
}

.advanced-select-chevron {
  flex-shrink: 0;
  color: #71717a;

  transition: transform 180ms ease;
}

.advanced-select-trigger[aria-expanded="true"]
  .advanced-select-chevron {
    transform: rotate(180deg);
}

.advanced-select-trigger-icon,
.advanced-select-option-icon {
  flex-shrink: 0;
  color: #52525b;
}

/* Menu */

.advanced-select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 20;

  box-sizing: border-box;

  max-height: 280px;
  padding: 4px;

  overflow-y: auto;
  overscroll-behavior: contain;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

  animation: advanced-select-enter 150ms ease-out;
}

@keyframes advanced-select-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Groups */

.advanced-select-group + .advanced-select-group {
  margin-top: 6px;
  padding-top: 6px;

  border-top: 1px solid #e4e4e7;
}

.advanced-select-group-label {
  padding: 8px 10px 5px;

  color: #71717a;

  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 1px;

  text-transform: uppercase;
}

/* Options */

.advanced-select-option {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 12px;

  min-height: 36px;
  padding: 9px 10px;

  color: #18181b;

  border-radius: 4px;

  font-size: 0.8125rem;
  line-height: 1.4;

  cursor: pointer;
}

.advanced-select-option:hover {
  background: #f4f4f5;
}

.advanced-select-option[data-active="true"] {
  background: #eef2ff;
  color: #4338ca;

  outline: 1px solid #c7d2fe;
  outline-offset: -1px;
}

.advanced-select-option[data-selected="true"] {
  color: #4338ca;
  font-weight: 600;
}

.advanced-select-option-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;

  min-width: 0;

  overflow-wrap: anywhere;
}

.advanced-select-description {
  color: #71717a;

  font-size: 0.6875rem;
  font-weight: 400;
  line-height: 1.5;
}

/* Checkmark */

.advanced-select-option[data-selected="true"]::after {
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
  .advanced-select-menu {
    animation: none;
  }

  .advanced-select-trigger,
  .advanced-select-chevron {
    transition: none;
  }
}

@media (forced-colors: active) {
  .advanced-select-trigger:focus {
    outline: 2px solid Highlight;
  }

  .advanced-select-option[data-active="true"] {
    outline: 2px solid Highlight;
  }
}
`

export const ADVANCED_SELECT_JS = `
(() => {
  let instance = 0;

  document.querySelectorAll('.advanced-select').forEach(root => {
    const trigger = root.querySelector('.advanced-select-trigger');
    const menu = root.querySelector('.advanced-select-menu');
    const value = root.querySelector('.advanced-select-value');
    const icon = root.querySelector('.advanced-select-trigger-icon');
    const input = root.querySelector('input[type="hidden"]');

    const options = Array.from(
      root.querySelectorAll('.advanced-select-option')
    );

    if (!trigger || !menu || !value || !input || !options.length) {
      return;
    }

    if (root.dataset.initialized === 'true') return;

    root.dataset.initialized = 'true';

    let menuId;

    do {
      menuId = 'advanced-select-' + (++instance);
    } while (document.getElementById(menuId));

    menu.id = menuId;
    trigger.setAttribute('aria-controls', menuId);

    options.forEach((option, index) => {
      option.id = menuId + '-option-' + index;
    });

    let open = false;

    let selectedIndex = options.findIndex(
      option => option.dataset.value === input.value
    );

    let activeIndex = -1;
    let search = '';
    let lastKeyTime = 0;

    function render() {
      const selected = options[selectedIndex];
      const active = options[activeIndex];

      menu.hidden = !open;

      trigger.setAttribute('aria-expanded', String(open));

      if (open && active) {
        trigger.setAttribute(
          'aria-activedescendant',
          active.id
        );
      } else {
        trigger.removeAttribute('aria-activedescendant');
      }

      value.textContent =
        selected?.dataset.label ??
        root.dataset.placeholder ??
        '';

      value.dataset.placeholder = String(!selected);

      input.value = selected?.dataset.value ?? '';

      if (icon) {
        const path = selected?.dataset.icon ?? '';

        icon.toggleAttribute('hidden', !path);

        icon.querySelector('path')
          ?.setAttribute('d', path);
      }

      options.forEach((option, index) => {
        option.dataset.selected =
          String(index === selectedIndex);

        option.dataset.active =
          String(open && index === activeIndex);

        option.setAttribute(
          'aria-selected',
          String(
            index === (open ? activeIndex : selectedIndex)
          )
        );
      });
    }

    function revealActive() {
      if (!open) return;

      options[activeIndex]?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest'
      });
    }

    function openMenu(index = Math.max(0, selectedIndex)) {
      activeIndex = index;
      open = true;

      render();
      revealActive();
    }

    function closeMenu() {
      open = false;
      activeIndex = -1;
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
      if (!options[index]) return;

      const changed = selectedIndex !== index;

      selectedIndex = index;

      closeMenu();

      if (changed) {
        input.dispatchEvent(
          new Event('change', { bubbles: true })
        );
      }
    }

    function commitActive() {
      if (open) selectOption(activeIndex);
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

        const label =
          options[index].dataset.label.toLowerCase();

        if (label.startsWith(prefix)) {
          setActive(index);
          break;
        }
      }
    }

    trigger.addEventListener('click', () => {
      trigger.focus();

      if (open) closeMenu();
      else openMenu();
    });

    trigger.addEventListener('keydown', event => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.isComposing
      ) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();

          if (!open) openMenu();
          else if (!event.altKey) setActive(activeIndex + 1);

          break;

        case 'ArrowUp':
          event.preventDefault();

          if (!open) openMenu(0);
          else if (event.altKey) commitActive();
          else setActive(activeIndex - 1);

          break;

        case 'Home':
          event.preventDefault();

          if (!open) openMenu(0);
          else setActive(0);

          break;

        case 'End':
          event.preventDefault();

          if (!open) openMenu(options.length - 1);
          else setActive(options.length - 1);

          break;

        case 'Enter':
        case ' ':
          event.preventDefault();

          if (open) commitActive();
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
          commitActive();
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

    trigger.addEventListener('blur', closeMenu);

    document.addEventListener('click', event => {
      if (open && !root.contains(event.target)) {
        closeMenu();
      }
    });

    render();
  });
})();
`

export const ADVANCED_SELECT_PREVIEW_HTML = `
<div class="advanced-select">
  <span class="advanced-select-label">
    {{ state.config.label }}
  </span>

  <div class="advanced-select-control">
    <div
      #trigger
      class="advanced-select-trigger"
      role="combobox"
      tabindex="0"
      [attr.aria-label]="state.config.label"
      aria-haspopup="listbox"
      [attr.aria-expanded]="state.open()"
      [attr.aria-controls]="state.menuId"
      [attr.aria-activedescendant]="state.activeOptionId()"
      (click)="state.toggleMenu(trigger)"
      (keydown)="state.onKeyDown($event)"
      (blur)="state.closeMenu()"
    >
      @if (state.selectedOption()?.icon; as icon) {
        <svg
          class="advanced-select-trigger-icon"
          width="20" height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path [attr.d]="icon" />
        </svg>
      }

      <span
        class="advanced-select-value"
        [attr.data-placeholder]="!state.selectedOption()"
      >
        {{
          state.selectedOption()?.label ??
          state.config.placeholder
        }}
      </span>

      ${CHEVRON}
    </div>

    <div
      class="advanced-select-menu"
      role="listbox"
      [attr.aria-label]="state.config.label"
      [id]="state.menuId"
      [hidden]="!state.open()"
    >
      @for (group of state.config.groups; track $index) {
        <div
          [class.advanced-select-group]="!!group.label"
          [attr.role]="group.label ? 'group' : null"
          [attr.aria-label]="group.label ?? null"
        >
          @if (group.label) {
            <div
              class="advanced-select-group-label"
              aria-hidden="true"
            >
              {{ group.label }}
            </div>
          }

          @for (option of group.options; track option.value) {
            <div
              class="advanced-select-option"
              role="option"
              [id]="state.optionId(option.value)"
              [attr.data-active]="
                state.open() &&
                state.activeOption()?.value === option.value
              "
              [attr.data-selected]="
                state.selectedValue() === option.value
              "
              [attr.aria-selected]="
                state.open()
                  ? state.activeOption()?.value === option.value
                  : state.selectedValue() === option.value
              "
              (mousedown)="$event.preventDefault()"
              (click)="state.selectOption(option.value, trigger)"
            >
              @if (option.icon) {
                <svg
                  class="advanced-select-option-icon"
                  width="20" height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path [attr.d]="option.icon" />
                </svg>
              }

              <span class="advanced-select-option-content">
                <span>{{ option.label }}</span>

                @if (option.description) {
                  <span class="advanced-select-description">
                    {{ option.description }}
                  </span>
                }
              </span>
            </div>
          }
        </div>
      }
    </div>
  </div>

  <input
    type="hidden"
    [name]="state.config.name"
    [value]="state.selectedValue()"
  />
</div>
`

let advancedSelectInstance = 0

export class AdvancedSelectState {
    readonly menuId =
        'grimoire-advanced-select-' + (++advancedSelectInstance)

    readonly options: readonly AdvancedSelectOption[]

    readonly open = signal(false)
    readonly selectedValue = signal('')
    readonly activeIndex = signal(-1)

    readonly selectedOption = computed(() =>
        this.options.find(
            option => option.value === this.selectedValue()
        )
    )

    readonly activeOption = computed(() =>
        this.options[this.activeIndex()]
    )

    readonly activeOptionId = computed(() => {
        if (!this.open()) return null

        const option = this.activeOption()

        return option ? this.optionId(option.value) : null
    })

    private search = ''
    private lastKeyTime = 0

    constructor(
        readonly config: AdvancedSelectConfig,
        private readonly host: ElementRef<HTMLElement>,
        private readonly injector: Injector
    ) {
        this.options = config.groups.flatMap(
            group => group.options
        )

        const selected = this.options.find(
            option => option.value === config.defaultValue
        )

        this.selectedValue.set(selected?.value ?? '')
    }

    optionId(value: string): string {
        return this.menuId + '-option-' + encodeURIComponent(value)
    }

    toggleMenu(trigger: HTMLElement): void {
        trigger.focus()

        if (this.open()) {
            this.closeMenu()
        } else {
            this.openMenu()
        }
    }

    private openMenu(index?: number): void {
        if (this.options.length === 0) return

        const selectedIndex = this.options.findIndex(
            option => option.value === this.selectedValue()
        )

        this.activeIndex.set(
            index ?? Math.max(0, selectedIndex)
        )

        this.open.set(true)

        this.revealActive()
    }

    closeMenu(): void {
        this.open.set(false)
        this.activeIndex.set(-1)

        this.search = ''
    }

    private setActive(index: number): void {
        if (this.options.length === 0) return

        const next = Math.max(
            0,
            Math.min(index, this.options.length - 1)
        )

        this.activeIndex.set(next)

        this.revealActive()
    }

    selectOption(
        value: string,
        trigger?: HTMLElement
    ): void {
        const exists = this.options.some(
            option => option.value === value
        )

        if (!exists) return

        this.selectedValue.set(value)

        this.closeMenu()

        trigger?.focus()
    }

    private commitActive(): void {
        const option = this.activeOption()

        if (this.open() && option) {
            this.selectOption(option.value)
        }
    }

    onKeyDown(event: KeyboardEvent): void {
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.isComposing
        ) return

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
                event.preventDefault()

                if (!this.open()) {
                    this.openMenu(0)
                } else {
                    this.setActive(0)
                }

                break

            case 'End':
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

    onDocumentClick(event: MouseEvent): void {
        if (
            this.open() &&
            event.target instanceof Node &&
            !this.host.nativeElement.contains(event.target)
        ) {
            this.closeMenu()
        }
    }

    private revealActive(): void {
        afterNextRender(() => {
            const id = this.activeOptionId()

            if (!id) return

            this.host.nativeElement
                .querySelector<HTMLElement>(
                    '#' + CSS.escape(id)
                )
                ?.scrollIntoView({
                    block: 'nearest',
                    inline: 'nearest'
                })
        }, {
            injector: this.injector
        })
    }
}

export const ADVANCED_SELECT_PREVIEW_CSS = `
:host {
  display: block;

  width: min(100%, 300px);
  min-height: 360px;
}

:host-context([data-preview-environment="dark"])
  .advanced-select-label {
    color: #ffffff;
}
`

export const ADVANCED_SELECT_COLORS = [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text & Label', hex: '#18181B' },
    { name: 'Border', hex: '#D4D4D8' },
    { name: 'Menu Border', hex: '#E4E4E7' },
    { name: 'Hover Border', hex: '#A1A1AA' },
    { name: 'Icon', hex: '#52525B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Focus & Checkmark', hex: '#4F46E5' },
    { name: 'Focus Ring', hex: '#4F46E526' },
    { name: 'Active Background', hex: '#EEF2FF' },
    { name: 'Active Outline', hex: '#C7D2FE' },
    { name: 'Selected Text', hex: '#4338CA' },
    { name: 'Option Hover', hex: '#F4F4F5' }
]

export const ADVANCED_SELECT_DARK_COLORS =
    ADVANCED_SELECT_COLORS.map(color => {
        if (color.name === 'Background') {
            return {
                name: 'Background & Label',
                hex: '#FFFFFF'
            }
        }

        if (color.name === 'Text & Label') {
            return {
                name: 'Text',
                hex: '#18181B'
            }
        }

        return color
    })