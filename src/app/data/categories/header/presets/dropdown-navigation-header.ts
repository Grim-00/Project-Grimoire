import { Component, ElementRef, inject, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const DROPDOWN_CHEVRON = `
<svg width="16" height="16" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <path d="m6 9 6 6 6-6" />
</svg>
`

const DROPDOWN_COMPONENTS_ICON = `
<svg width="22" height="22" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linejoin="round" aria-hidden="true">
  <path d="m12 3 10 5-10 5L2 8Z" />
  <path d="m2 12 10 5 10-5M2 16l10 5 10-5" />
</svg>
`

const DROPDOWN_TEMPLATES_ICON = `
<svg width="22" height="22" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linejoin="round" aria-hidden="true">
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18M10 9v12" />
</svg>
`

const DROPDOWN_THEMES_ICON = `
<svg width="22" height="22" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <path d="M12 3a9 9 0 1 0 0 18h1.5a1.5 1.5 0 0 0
    0-3 2 2 0 0 1 0-4H17a4 4 0 0 0 4-4c0-4-4-7-9-7Z" />
  <circle cx="7.5" cy="10" r="0.7" />
  <circle cx="11" cy="7" r="0.7" />
  <circle cx="15.5" cy="8" r="0.7" />
</svg>
`

const DROPDOWN_BRAND = `
<a class="dropdown-brand" href="/">
  Brand.
</a>
`

const DROPDOWN_PANEL = `
<div class="dropdown-panel">
  <p class="dropdown-panel-heading">
    Explore our products
  </p>

  <a class="dropdown-panel-link" href="/components">
    <span class="dropdown-item-icon">
      ${DROPDOWN_COMPONENTS_ICON}
    </span>

    <span class="dropdown-item-content">
      <strong>Components</strong>
      <span>Explore the component library.</span>
    </span>
  </a>

  <a class="dropdown-panel-link" href="/templates">
    <span class="dropdown-item-icon">
      ${DROPDOWN_TEMPLATES_ICON}
    </span>

    <span class="dropdown-item-content">
      <strong>Templates</strong>
      <span>Ready-to-use page layouts.</span>
    </span>
  </a>

  <a class="dropdown-panel-link" href="/themes">
    <span class="dropdown-item-icon">
      ${DROPDOWN_THEMES_ICON}
    </span>

    <span class="dropdown-item-content">
      <strong>Themes</strong>
      <span>Customize your design system.</span>
    </span>
  </a>
</div>
`

const DROPDOWN_CTA = `
<a class="dropdown-cta" href="/login">
  Sign in
</a>
`

export const DROPDOWN_NAVIGATION_HEADER_HTML = `
<div class="dropdown-container" data-open="false">
  <header class="dropdown-header">
    ${DROPDOWN_BRAND}

    <nav class="dropdown-nav" aria-label="Main navigation">
      <a href="/" aria-current="page">Home</a>

      <div class="dropdown-item">
        <button
          type="button"
          class="dropdown-trigger"
          aria-expanded="false"
        >
          Products
          ${DROPDOWN_CHEVRON}
        </button>

        ${DROPDOWN_PANEL}
      </div>

      <a href="/pricing">Pricing</a>
    </nav>

    ${DROPDOWN_CTA}
  </header>
</div>
`

export const DROPDOWN_NAVIGATION_HEADER_CSS = `
.dropdown-container {
  width: 100%;

  container-name: dropdown-header;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.dropdown-header {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 24px;

  width: 100%;
  padding: 16px 24px;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;
}

.dropdown-brand {
  color: #18181b;

  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.5px;

  text-decoration: none;
  white-space: nowrap;
}

.dropdown-nav {
  display: flex;
  align-items: center;
  gap: 20px;

  margin-left: auto;
}

.dropdown-nav > a,
.dropdown-trigger {
  padding: 8px 0;

  color: #52525b;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;

  transition: color 150ms ease;
}

.dropdown-nav > a:hover,
.dropdown-nav > a[aria-current="page"],
.dropdown-trigger:hover {
  color: #18181b;
}

/* Dropdown trigger */

.dropdown-item {
  position: relative;
}

.dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  background: transparent;
  border: none;

  cursor: pointer;
}

.dropdown-trigger svg {
  flex-shrink: 0;

  transition: transform 180ms ease;
}

.dropdown-trigger[aria-expanded="true"] {
  color: #4f46e5;
}

.dropdown-trigger[aria-expanded="true"] svg {
  transform: rotate(180deg);
}

/* Dropdown panel */

.dropdown-panel {
  position: absolute;
  top: calc(100% + 12px);
  left: 50%;
  z-index: 10;

  box-sizing: border-box;

  display: none;
  flex-direction: column;
  gap: 4px;

  width: 300px;
  padding: 10px;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 10px;

  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);

  transform: translateX(-50%);
}

.dropdown-container[data-open="true"]
  .dropdown-panel {
    display: flex;

    animation: dropdown-enter 180ms ease-out;
}

.dropdown-panel-heading {
  margin: 0;
  padding: 8px 10px;

  color: #71717a;

  font-size: 0.6875rem;
  font-weight: 650;
  letter-spacing: 0.5px;

  text-transform: uppercase;
}

.dropdown-panel-link {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 10px;

  color: #18181b;

  border-radius: 6px;

  text-decoration: none;

  transition: background 150ms ease;
}

.dropdown-panel-link:hover {
  background: #f4f4f5;
}

.dropdown-item-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 42px;
  height: 42px;

  background: #eef2ff;
  color: #4f46e5;

  border-radius: 8px;
}

.dropdown-item-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
}

.dropdown-item-content strong {
  font-size: 0.875rem;
  font-weight: 600;
}

.dropdown-item-content > span {
  color: #71717a;

  font-size: 0.75rem;
  line-height: 1.4;

  overflow-wrap: anywhere;
}

/* CTA */

.dropdown-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 10px 16px;

  background: #18181b;
  color: #ffffff;

  border-radius: 6px;

  font-size: 0.875rem;
  font-weight: 600;

  text-decoration: none;
  white-space: nowrap;

  transition: background 150ms ease;
}

.dropdown-cta:hover {
  background: #3f3f46;
}

.dropdown-header a:focus-visible,
.dropdown-header button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

@keyframes dropdown-enter {
  from {
    opacity: 0;
    transform: translate(-50%, -6px);
  }

  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

/* Mobile layout */

@container dropdown-header (max-width: 640px) {
  .dropdown-header {
    flex-wrap: wrap;
    justify-content: space-between;

    gap: 16px;
    padding: 16px;
  }

  .dropdown-nav {
    order: 3;

    flex-direction: column;
    align-items: stretch;
    flex-basis: 100%;

    gap: 4px;
    margin-left: 0;
    padding-top: 12px;

    border-top: 1px solid #e4e4e7;
  }

  .dropdown-nav > a,
  .dropdown-trigger {
    box-sizing: border-box;

    width: 100%;
    padding: 10px;

    border-radius: 6px;
  }

  .dropdown-nav > a:hover,
  .dropdown-trigger:hover {
    background: #f4f4f5;
  }

  .dropdown-trigger {
    justify-content: space-between;
  }

  .dropdown-panel {
    position: static;

    width: 100%;
    margin-top: 6px;

    background: #fafafa;

    box-shadow: none;

    transform: none;
  }

  .dropdown-container[data-open="true"]
    .dropdown-panel {
      animation: dropdown-mobile-enter 180ms ease-out;
  }

  .dropdown-panel-link {
    padding: 8px;
  }

  .dropdown-item-icon {
    width: 36px;
    height: 36px;
  }
}

@keyframes dropdown-mobile-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dropdown-panel,
  .dropdown-header a,
  .dropdown-trigger,
  .dropdown-trigger svg {
    animation: none;
    transition: none;
  }
}
`

export const DROPDOWN_NAVIGATION_HEADER_JS = `
document.querySelectorAll('.dropdown-container').forEach(root => {
  const item = root.querySelector('.dropdown-item');
  const trigger = root.querySelector('.dropdown-trigger');
  const panel = root.querySelector('.dropdown-panel');

  if (!item || !trigger || !panel) return;

  function setOpen(open) {
    root.dataset.open = String(open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  trigger.addEventListener('click', () => {
    setOpen(root.dataset.open !== 'true');
  });

  panel.addEventListener('click', event => {
    if (event.target.closest('a')) {
      setOpen(false);
    }
  });

  root.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      root.dataset.open === 'true'
    ) {
      event.preventDefault();

      setOpen(false);
      trigger.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!item.contains(event.target)) {
      setOpen(false);
    }
  });

  item.addEventListener('focusout', event => {
    if (!item.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });
});
`

const DROPDOWN_NAVIGATION_HEADER_PREVIEW_HTML = `
<div
  class="dropdown-container"
  [attr.data-open]="open()"
  (keydown.escape)="closeDropdown(trigger, $event)"
  (click)="onHeaderClick($event, trigger)"
>
  <header class="dropdown-header">
    ${DROPDOWN_BRAND}

    <nav class="dropdown-nav" aria-label="Main navigation">
      <a href="/" aria-current="page">Home</a>

      <div
        class="dropdown-item"
        (focusout)="onFocusOut($event)"
      >
        <button
          #trigger
          type="button"
          class="dropdown-trigger"
          [attr.aria-expanded]="open()"
          (click)="toggleDropdown()"
        >
          Products
          ${DROPDOWN_CHEVRON}
        </button>

        ${DROPDOWN_PANEL}
      </div>

      <a href="/pricing">Pricing</a>
    </nav>

    ${DROPDOWN_CTA}
  </header>
</div>
`

const DROPDOWN_NAVIGATION_HEADER_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

.dropdown-container {
  min-height: 340px;
}
`

@Component({
  selector: 'app-dropdown-navigation-header-preview',
  standalone: true,
  template: DROPDOWN_NAVIGATION_HEADER_PREVIEW_HTML,
  styles: [
    DROPDOWN_NAVIGATION_HEADER_CSS,
    DROPDOWN_NAVIGATION_HEADER_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)'
  }
})
export class DropdownNavigationHeaderPreview {
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef)

  protected readonly open = signal(false)

  protected toggleDropdown(): void {
    this.open.update(value => !value)
  }

  protected closeDropdown(
    trigger: HTMLButtonElement,
    event: Event
  ): void {
    if (!this.open()) return

    event.preventDefault()

    this.open.set(false)
    trigger.focus()
  }

  protected onHeaderClick(
    event: MouseEvent,
    trigger: HTMLButtonElement
  ): void {
    if (!(event.target instanceof Element)) return

    const link = event.target.closest('a')

    if (!link) return

    event.preventDefault()

    if (link.closest('.dropdown-panel')) {
      trigger.focus()
    }

    this.open.set(false)
  }

  protected onFocusOut(event: FocusEvent): void {
    const item = event.currentTarget

    if (!(item instanceof HTMLElement)) return

    if (
      !(event.relatedTarget instanceof Node) ||
      !item.contains(event.relatedTarget)
    ) {
      this.open.set(false)
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    const item = this.host.nativeElement
      .querySelector('.dropdown-item')

    if (
      item &&
      event.target instanceof Node &&
      !item.contains(event.target)
    ) {
      this.open.set(false)
    }
  }
}

export const DROPDOWN_NAVIGATION_HEADER_PRESET: ComponentPreset = {
  id: 'dropdown-navigation-header',
  name: 'Dropdown Navigation Header',
  description: 'A responsive navigation header with an accessible dropdown containing icons and descriptions.',
  subcategoryIds: ['responsive', 'functional'],

  html: DROPDOWN_NAVIGATION_HEADER_HTML,
  css: DROPDOWN_NAVIGATION_HEADER_CSS,
  javascript: DROPDOWN_NAVIGATION_HEADER_JS,
  previewComponent: DropdownNavigationHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 400,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Brand & CTA', hex: '#18181B' },
    { name: 'Navigation', hex: '#52525B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Hover Surface', hex: '#F4F4F5' },
    { name: 'Mobile Surface', hex: '#FAFAFA' },
    { name: 'Icon Background', hex: '#EEF2FF' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Focus', hex: '#6366F1' },
    { name: 'CTA Hover', hex: '#3F3F46' }
  ]
}