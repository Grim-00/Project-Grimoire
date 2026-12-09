import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { DARK_ENVIRONMENT } from '../../../preview-environemnts'

const MENU_ICON = `
<svg width="20" height="20" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" aria-hidden="true">
  <path d="M4 6h16M4 12h16M4 18h16" />
</svg>
`

const SEARCH_ICON = `
<svg width="18" height="18" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" aria-hidden="true">
  <circle cx="11" cy="11" r="7" />
  <path d="m16 16 5 5" />
</svg>
`

const BELL_ICON = `
<svg width="20" height="20" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
  <path d="M10 21h4" />
</svg>
`

const DASHBOARD_BRAND = `
<a class="dashboard-brand" href="/" aria-label="Workspace home">
  <span class="dashboard-logo" aria-hidden="true">
    <svg width="19" height="19" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="1.8"
      stroke-linecap="round" stroke-linejoin="round">
      <path d="m12 3 10 5-10 5L2 8Z" />
      <path d="m2 12 10 5 10-5M2 16l10 5 10-5" />
    </svg>
  </span>

  <span class="dashboard-brand-name">Workspace</span>
</a>
`

const DASHBOARD_SEARCH = `
<form class="dashboard-search" action="/search" method="get" role="search">
  <input
    type="search"
    name="q"
    placeholder="Search workspace..."
    aria-label="Search workspace"
    autocomplete="off"
    required
  />

  <button
    type="submit"
    class="dashboard-search-button"
    aria-label="Search"
  >
    ${SEARCH_ICON}
  </button>
</form>
`

const DASHBOARD_PANELS = `
<nav
  class="dashboard-panel dashboard-panel--navigation"
  aria-label="Workspace navigation"
>
  <a href="/dashboard">Overview</a>
  <a href="/projects">Projects</a>
  <a href="/analytics">Analytics</a>
  <a href="/settings">Settings</a>
</nav>

<section
  class="dashboard-panel dashboard-panel--notifications"
  aria-label="Notifications"
>
  <h3>Notifications</h3>

  <div class="dashboard-notification">
    <span class="dashboard-notification-dot"></span>
    <div>
      <strong>Project updated</strong>
      <p>Your latest changes were saved.</p>
    </div>
  </div>

  <div class="dashboard-notification">
    <span class="dashboard-notification-dot"></span>
    <div>
      <strong>New team member</strong>
      <p>Jordan joined your workspace.</p>
    </div>
  </div>
</section>

<nav
  class="dashboard-panel dashboard-panel--profile"
  aria-label="Account navigation"
>
  <div class="dashboard-profile-info">
    <strong>Grim</strong>
    <p>grim@example.com</p>
  </div>

  <a href="/profile">My profile</a>
  <a href="/account">Account settings</a>
  <a href="/billing">Billing</a>
</nav>
`

export const DASHBOARD_HEADER_HTML = `
<div class="dashboard-container" data-open="none">
  <header class="dashboard-header">

    <button
      type="button"
      class="dashboard-icon-button dashboard-menu"
      data-toggle="navigation"
      aria-label="Toggle navigation"
      aria-expanded="false"
    >
      ${MENU_ICON}
    </button>

    ${DASHBOARD_BRAND}

    ${DASHBOARD_SEARCH}

    <button
      type="button"
      class="dashboard-icon-button dashboard-bell"
      data-toggle="notifications"
      aria-label="Notifications"
      aria-expanded="false"
    >
      ${BELL_ICON}
      <span class="dashboard-bell-dot" aria-hidden="true"></span>
    </button>

    <button
      type="button"
      class="dashboard-avatar"
      data-toggle="profile"
      aria-label="Account menu"
      aria-expanded="false"
    >
      GR
    </button>

  </header>

  ${DASHBOARD_PANELS}
</div>
`

export const DASHBOARD_HEADER_CSS = `
.dashboard-container {
  width: 100%;

  container-name: dashboard;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.dashboard-header {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto auto;
  grid-template-areas: "menu brand search bell profile";
  align-items: center;
  gap: 16px;

  width: 100%;
  padding: 14px 20px;

  background: #18181b;
  color: #ffffff;

  border: 1px solid #3f3f46;
  border-radius: 8px;
}

.dashboard-menu {
  grid-area: menu;
}

.dashboard-brand {
  grid-area: brand;

  display: flex;
  align-items: center;
  gap: 10px;

  min-width: 0;

  color: #ffffff;

  font-size: 0.9375rem;
  font-weight: 650;

  text-decoration: none;
  white-space: nowrap;
}

.dashboard-logo {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 34px;
  height: 34px;

  background: #4f46e5;
  border-radius: 7px;
}

.dashboard-search {
  grid-area: search;

  display: flex;
  align-items: center;
  gap: 8px;

  box-sizing: border-box;

  width: 100%;
  max-width: 320px;
  min-width: 0;

  justify-self: end;

  padding: 0 8px 0 12px;

  background: #27272a;

  border: 1px solid #3f3f46;
  border-radius: 6px;
}

.dashboard-search input {
  flex: 1;

  width: 100%;
  min-width: 0;
  padding: 10px 0;

  background: transparent;
  color: #ffffff;

  border: none;

  font: inherit;
  font-size: 0.8125rem;
}

.dashboard-search input::placeholder {
  color: #a1a1aa;
}

.dashboard-search input:focus {
  outline: none;
}

.dashboard-search:focus-within {
  outline: 2px solid #818cf8;
  outline-offset: 2px;
}

.dashboard-search-button,
.dashboard-icon-button {
  position: relative;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  padding: 0;

  flex-shrink: 0;

  background: transparent;
  color: #a1a1aa;

  border: none;
  border-radius: 6px;

  cursor: pointer;

  transition:
    background 150ms ease,
    color 150ms ease;
}

.dashboard-search-button {
  width: 28px;
  height: 28px;
}

.dashboard-icon-button:hover,
.dashboard-search-button:hover,
.dashboard-icon-button[aria-expanded="true"] {
  background: #3f3f46;
  color: #ffffff;
}

.dashboard-bell {
  grid-area: bell;
}

.dashboard-bell-dot {
  position: absolute;
  top: 5px;
  right: 6px;

  width: 7px;
  height: 7px;

  background: #818cf8;

  border: 2px solid #18181b;
  border-radius: 50%;
}

.dashboard-avatar {
  grid-area: profile;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  padding: 0;

  background: #4f46e5;
  color: #ffffff;

  border: none;
  border-radius: 50%;

  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 700;

  cursor: pointer;
}

.dashboard-avatar:hover,
.dashboard-avatar[aria-expanded="true"] {
  background: #4338ca;
}

.dashboard-container button:focus-visible,
.dashboard-container a:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 3px;
}

/* Panels */

.dashboard-panel {
  box-sizing: border-box;

  display: none;
  flex-direction: column;
  gap: 6px;

  width: min(100%, 300px);
  margin: 8px 0 0 auto;
  padding: 14px;

  background: #18181b;
  color: #ffffff;

  border: 1px solid #3f3f46;
  border-radius: 8px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);

  font-size: 0.8125rem;
}

.dashboard-panel--navigation {
  margin-left: 0;
  margin-right: auto;
}

.dashboard-container[data-open="navigation"]
  .dashboard-panel--navigation,
.dashboard-container[data-open="notifications"]
  .dashboard-panel--notifications,
.dashboard-container[data-open="profile"]
  .dashboard-panel--profile {
    display: flex;
}

.dashboard-panel a {
  padding: 10px;

  color: #d4d4d8;

  border-radius: 5px;

  text-decoration: none;

  transition: background 150ms ease;
}

.dashboard-panel a:hover {
  background: #27272a;
  color: #ffffff;
}

.dashboard-panel h3 {
  margin: 0 0 6px;

  font-size: 0.875rem;
  font-weight: 600;
}

.dashboard-panel p {
  margin: 4px 0 0;

  color: #a1a1aa;
  font-size: 0.75rem;
  line-height: 1.5;

  overflow-wrap: anywhere;
}

.dashboard-notification {
  display: flex;
  align-items: flex-start;
  gap: 10px;

  padding: 12px;

  background: #27272a;
  border-radius: 6px;
}

.dashboard-notification-dot {
  flex-shrink: 0;

  width: 7px;
  height: 7px;
  margin-top: 6px;

  background: #818cf8;
  border-radius: 50%;
}

.dashboard-profile-info {
  padding: 4px 10px 12px;
  margin-bottom: 4px;

  border-bottom: 1px solid #3f3f46;
}

/* Responsive layout */

@container dashboard (max-width: 640px) {
  .dashboard-header {
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    grid-template-areas:
      "menu brand bell profile"
      "search search search search";

    gap: 12px;
    padding: 12px;
  }

  .dashboard-search {
    max-width: none;
  }

  .dashboard-panel {
    width: 100%;
  }
}

@container dashboard (max-width: 340px) {
  .dashboard-brand-name {
    display: none;
  }

  .dashboard-header {
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-container button,
  .dashboard-container a {
    transition: none;
  }
}
`

export const DASHBOARD_HEADER_JS = `
document.querySelectorAll('.dashboard-container').forEach(root => {
  const toggles = Array.from(
    root.querySelectorAll('[data-toggle]')
  );

  function setPanel(panel) {
    root.dataset.open = panel;

    toggles.forEach(button => {
      button.setAttribute(
        'aria-expanded',
        String(button.dataset.toggle === panel)
      );
    });
  }

  toggles.forEach(button => {
    button.addEventListener('click', () => {
      const panel = button.dataset.toggle;

      setPanel(
        root.dataset.open === panel ? 'none' : panel
      );
    });
  });

  root.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      root.dataset.open !== 'none'
    ) {
      event.preventDefault();

      const trigger = toggles.find(
        button => button.dataset.toggle === root.dataset.open
      );

      setPanel('none');
      trigger?.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!root.contains(event.target)) {
      setPanel('none');
    }
  });

  const search = root.querySelector('.dashboard-search');

  search?.addEventListener('submit', event => {
    const query = String(
      new FormData(search).get('q') ?? ''
    ).trim();

    if (!query) {
      event.preventDefault();
      return;
    }

    const accepted = root.dispatchEvent(
      new CustomEvent('dashboardsearch', {
        bubbles: true,
        cancelable: true,
        detail: { query }
      })
    );

    if (!accepted) {
      event.preventDefault();
    }
  });
});
`

const DASHBOARD_HEADER_PREVIEW_HTML = `
<div
  #root
  class="dashboard-container"
  [attr.data-open]="openPanel()"
  (keydown.escape)="closePanel(root, $event)"
  (click)="preventNavigation($event)"
  (submit)="onSearch($event)"
>
  <header class="dashboard-header">

    <button
      type="button"
      class="dashboard-icon-button dashboard-menu"
      data-toggle="navigation"
      aria-label="Toggle navigation"
      [attr.aria-expanded]="openPanel() === 'navigation'"
      (click)="togglePanel('navigation')"
    >
      ${MENU_ICON}
    </button>

    ${DASHBOARD_BRAND}

    ${DASHBOARD_SEARCH}

    <button
      type="button"
      class="dashboard-icon-button dashboard-bell"
      data-toggle="notifications"
      aria-label="Notifications"
      [attr.aria-expanded]="openPanel() === 'notifications'"
      (click)="togglePanel('notifications')"
    >
      ${BELL_ICON}
      <span class="dashboard-bell-dot" aria-hidden="true"></span>
    </button>

    <button
      type="button"
      class="dashboard-avatar"
      data-toggle="profile"
      aria-label="Account menu"
      [attr.aria-expanded]="openPanel() === 'profile'"
      (click)="togglePanel('profile')"
    >
      GR
    </button>

  </header>

  ${DASHBOARD_PANELS}

  @if (searchMessage()) {
    <p class="dashboard-preview-message" role="status">
      {{ searchMessage() }}
    </p>
  }
</div>
`

const DASHBOARD_HEADER_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

.dashboard-preview-message {
  margin: 12px 0 0;
  padding: 10px 12px;

  background: #27272a;
  color: #e4e4e7;

  border-radius: 6px;

  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
`

type DashboardPanel =
  | 'none'
  | 'navigation'
  | 'notifications'
  | 'profile'

@Component({
  selector: 'app-dashboard-header-preview',
  standalone: true,
  template: DASHBOARD_HEADER_PREVIEW_HTML,
  styles: [
    DASHBOARD_HEADER_CSS,
    DASHBOARD_HEADER_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)'
  }
})
export class DashboardHeaderPreview {
  protected readonly openPanel =
    signal<DashboardPanel>('none')

  protected readonly searchMessage = signal('')

  protected togglePanel(
    panel: Exclude<DashboardPanel, 'none'>
  ): void {
    this.openPanel.update(current =>
      current === panel ? 'none' : panel
    )
  }

  protected closePanel(
    root: HTMLElement,
    event: Event
  ): void {
    const panel = this.openPanel()

    if (panel === 'none') return

    event.preventDefault()

    this.openPanel.set('none')

    root
      .querySelector<HTMLButtonElement>(
        '[data-toggle="' + panel + '"]'
      )
      ?.focus()
  }

  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      !event.target.closest('app-dashboard-header-preview')
    ) {
      this.openPanel.set('none')
    }
  }

  protected onSearch(event: Event): void {
    event.preventDefault()

    if (!(event.target instanceof HTMLFormElement)) return

    const query = String(
      new FormData(event.target).get('q') ?? ''
    ).trim()

    if (!query) return

    this.searchMessage.set('Searching for: ' + query)
  }
}

export const DASHBOARD_HEADER_PRESET: ComponentPreset = {
  id: 'dashboard-header',
  name: 'Dashboard Header',
  description: 'A dark application header with search, navigation, notifications and an account menu.',
  subcategoryIds: ['functional'],

  html: DASHBOARD_HEADER_HTML,
  css: DASHBOARD_HEADER_CSS,
  javascript: DASHBOARD_HEADER_JS,
  previewComponent: DashboardHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 340,
  defaultPreviewEnvironmentId: DARK_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Surface', hex: '#27272A' },
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Secondary Text', hex: '#D4D4D8' },
    { name: 'Muted Text', hex: '#A1A1AA' },
    { name: 'Border & Hover', hex: '#3F3F46' },
    { name: 'Accent', hex: '#4F46E5' },
    { name: 'Accent Hover', hex: '#4338CA' },
    { name: 'Focus', hex: '#818CF8' }
  ]
}