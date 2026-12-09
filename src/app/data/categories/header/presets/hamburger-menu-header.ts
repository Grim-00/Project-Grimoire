import { Component, ElementRef, inject, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const HAMBURGER_BRAND = `
<a class="hamburger-brand" href="/">
  <svg width="26" height="26" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2"
    stroke-linejoin="round" aria-hidden="true">
    <path d="m12 2 9 5v10l-9 5-9-5V7Z" />
    <path d="m12 7 5 3v4l-5 3-5-3v-4Z" />
  </svg>

  <span>Brand.</span>
</a>
`

const HAMBURGER_ICONS = `
<svg width="24" height="24" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" aria-hidden="true">

  <g class="hamburger-open-icon">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </g>

  <g class="hamburger-close-icon">
    <path d="m6 6 12 12M18 6 6 18" />
  </g>
</svg>
`

const HAMBURGER_NAVIGATION = `
<nav class="hamburger-nav" aria-label="Main navigation">
  <a href="/" aria-current="page">Home</a>
  <a href="/features">Features</a>
  <a href="/pricing">Pricing</a>
  <a href="/about">About</a>

  <a class="hamburger-cta" href="/register">
    Get started
  </a>
</nav>
`

export const HAMBURGER_MENU_HEADER_HTML = `
<div class="hamburger-container" data-open="false">
  <header class="hamburger-header">
    ${HAMBURGER_BRAND}

    <button
      type="button"
      class="hamburger-toggle"
      aria-label="Toggle navigation"
      aria-expanded="false"
    >
      ${HAMBURGER_ICONS}
    </button>

    ${HAMBURGER_NAVIGATION}
  </header>
</div>
`

export const HAMBURGER_MENU_HEADER_CSS = `
.hamburger-container {
  width: 100%;

  container-name: hamburger;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.hamburger-header {
  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 24px;

  width: 100%;
  padding: 18px 24px;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-radius: 8px;
}

.hamburger-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: #18181b;

  font-size: 1.25rem;
  font-weight: 750;

  text-decoration: none;
  white-space: nowrap;
}

.hamburger-brand svg {
  flex-shrink: 0;
}

.hamburger-nav {
  display: flex;
  align-items: center;
  gap: 24px;

  margin-left: auto;
}

.hamburger-nav a {
  color: #52525b;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.hamburger-nav a:hover,
.hamburger-nav a[aria-current="page"] {
  color: #18181b;
}

.hamburger-nav .hamburger-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 10px 16px;

  background: #18181b;
  color: #ffffff;

  border-radius: 6px;

  font-weight: 600;
  white-space: nowrap;
}

.hamburger-nav .hamburger-cta:hover {
  background: #3f3f46;
  color: #ffffff;
}

/* Menu toggle */

.hamburger-toggle {
  display: none;
  place-items: center;

  width: 40px;
  height: 40px;
  padding: 0;

  background: transparent;
  color: #18181b;

  border: none;
  border-radius: 6px;

  cursor: pointer;

  transition: background 150ms ease;
}

.hamburger-toggle:hover {
  background: #f4f4f5;
}

.hamburger-close-icon {
  display: none;
}

.hamburger-toggle[aria-expanded="true"]
  .hamburger-open-icon {
    display: none;
}

.hamburger-toggle[aria-expanded="true"]
  .hamburger-close-icon {
    display: block;
}

.hamburger-header a:focus-visible,
.hamburger-header button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

/* Mobile layout */

@container hamburger (max-width: 700px) {
  .hamburger-header {
    flex-wrap: wrap;
    justify-content: space-between;

    gap: 16px;
    padding: 16px;
  }

  .hamburger-toggle {
    display: grid;
  }

  .hamburger-nav {
    display: none;
    flex-direction: column;
    align-items: stretch;

    flex-basis: 100%;

    gap: 4px;
    margin-left: 0;
    padding-top: 16px;

    border-top: 1px solid #e4e4e7;
  }

  .hamburger-container[data-open="true"]
    .hamburger-nav {
      display: flex;

      animation: hamburger-enter 180ms ease-out;
  }

  .hamburger-nav a {
    padding: 12px;

    border-radius: 6px;
  }

  .hamburger-nav a:not(.hamburger-cta):hover,
  .hamburger-nav a[aria-current="page"] {
    background: #f4f4f5;
  }

  .hamburger-nav .hamburger-cta {
    margin-top: 8px;
  }
}

@keyframes hamburger-enter {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hamburger-nav,
  .hamburger-nav a,
  .hamburger-toggle {
    animation: none;
    transition: none;
  }
}
`

export const HAMBURGER_MENU_HEADER_JS = `
document.querySelectorAll('.hamburger-container').forEach(root => {
  const toggle = root.querySelector('.hamburger-toggle');
  const nav = root.querySelector('.hamburger-nav');

  if (!toggle || !nav) return;

  function setOpen(open) {
    root.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => {
    setOpen(root.dataset.open !== 'true');
  });

  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      setOpen(false);
    }
  });

  root.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      root.dataset.open === 'true'
    ) {
      setOpen(false);

      if (toggle.getClientRects().length) {
        event.preventDefault();
        toggle.focus();
      }
    }
  });

  document.addEventListener('click', event => {
    if (!root.contains(event.target)) {
      setOpen(false);
    }
  });

  const observer = new ResizeObserver(() => {
    if (!toggle.getClientRects().length) {
      setOpen(false);
    }
  });

  observer.observe(root);
});
`

const HAMBURGER_MENU_HEADER_PREVIEW_HTML = `
<div class="hamburger-preview">

  <div class="hamburger-preview-controls">
    <button
      type="button"
      [class.active]="!compact()"
      [attr.aria-pressed]="!compact()"
      (click)="setCompact(false)"
    >
      Desktop
    </button>

    <button
      type="button"
      [class.active]="compact()"
      [attr.aria-pressed]="compact()"
      (click)="setCompact(true)"
    >
      Mobile
    </button>
  </div>

  <div
    class="hamburger-preview-viewport"
    [class.compact]="compact()"
  >
    <div
      class="hamburger-container"
      [attr.data-open]="open()"
      (click)="onHeaderClick($event)"
      (keydown.escape)="closeMenu(toggle, $event)"
    >
      <header class="hamburger-header">
        ${HAMBURGER_BRAND}

        <button
          #toggle
          type="button"
          class="hamburger-toggle"
          aria-label="Toggle navigation"
          [attr.aria-expanded]="open()"
          (click)="toggleMenu()"
        >
          ${HAMBURGER_ICONS}
        </button>

        ${HAMBURGER_NAVIGATION}
      </header>
    </div>
  </div>

</div>
`

const HAMBURGER_MENU_HEADER_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

.hamburger-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  width: 100%;
}

.hamburger-preview-controls {
  display: flex;
  gap: 4px;

  padding: 4px;

  background: #e4e4e7;

  border-radius: 8px;
}

.hamburger-preview-controls button {
  padding: 7px 12px;

  background: transparent;
  color: #52525b;

  border: none;
  border-radius: 5px;

  font: 500 0.75rem system-ui, sans-serif;

  cursor: pointer;
}

.hamburger-preview-controls button.active {
  background: #ffffff;
  color: #18181b;

  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.hamburger-preview-controls button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}

.hamburger-preview-viewport {
  width: 100%;
  min-width: 0;
}

.hamburger-preview-viewport.compact {
  max-width: 340px;
}
`

@Component({
  selector: 'app-hamburger-menu-header-preview',
  standalone: true,
  template: HAMBURGER_MENU_HEADER_PREVIEW_HTML,
  styles: [
    HAMBURGER_MENU_HEADER_CSS,
    HAMBURGER_MENU_HEADER_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)'
  }
})
export class HamburgerMenuHeaderPreview {
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef)

  protected readonly open = signal(false)
  protected readonly compact = signal(true)

  protected toggleMenu(): void {
    this.open.update(value => !value)
  }

  protected setCompact(compact: boolean): void {
    this.compact.set(compact)
    this.open.set(false)
  }

  protected closeMenu(
    toggle: HTMLButtonElement,
    event: Event
  ): void {
    if (!this.open()) return

    this.open.set(false)

    if (toggle.getClientRects().length) {
      event.preventDefault()
      toggle.focus()
    }
  }

  protected onHeaderClick(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
      this.open.set(false)
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (
      event.target instanceof Node &&
      !this.host.nativeElement.contains(event.target)
    ) {
      this.open.set(false)
    }
  }
}

export const HAMBURGER_MENU_HEADER_PRESET: ComponentPreset = {
  id: 'hamburger-menu-header',
  name: 'Hamburger Menu Header',
  description: 'A responsive navigation header with an expandable mobile hamburger menu.',
  subcategoryIds: ['responsive', 'functional'],

  html: HAMBURGER_MENU_HEADER_HTML,
  css: HAMBURGER_MENU_HEADER_CSS,
  javascript: HAMBURGER_MENU_HEADER_JS,
  previewComponent: HamburgerMenuHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 320,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Brand & CTA', hex: '#18181B' },
    { name: 'Navigation', hex: '#52525B' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Hover Surface', hex: '#F4F4F5' },
    { name: 'CTA Hover', hex: '#3F3F46' },
    { name: 'Focus', hex: '#6366F1' }
  ]
}