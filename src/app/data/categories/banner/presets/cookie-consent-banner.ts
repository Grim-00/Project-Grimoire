import {
  Component,
  Injector,
  afterNextRender,
  inject,
  signal
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

interface CookiePreferences {
  readonly essential: true
  readonly analytics: boolean
  readonly marketing: boolean
}

type CookieChoice = 'accept' | 'reject' | 'custom'

const DEFAULT_COOKIE_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false
}

const COOKIE_CONSENT_BANNER_HEADING = `
<div class="cookie-banner-heading">
  <span class="cookie-banner-icon">
    <svg
      width="26" height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a9 9 0 1 0 9 9
        4.5 4.5 0 0 1-5-5
        4.5 4.5 0 0 1-4-4Z" />

      <circle cx="8" cy="10" r="0.8" />
      <circle cx="12" cy="16" r="0.8" />
      <circle cx="7" cy="15" r="0.8" />
    </svg>
  </span>

  <div class="cookie-banner-content">
    <h2 class="cookie-banner-title">
      Your privacy matters.
    </h2>

    <p class="cookie-banner-description">
      We use cookies to improve your experience.
      Choose which optional cookies you want to allow.
      You can change your preferences at any time.
    </p>

    <a class="cookie-banner-privacy" href="/privacy">
      Privacy policy
    </a>
  </div>
</div>
`

const COOKIE_ESSENTIAL_OPTION = `
<div class="cookie-banner-option">
  <div class="cookie-banner-option-content">
    <strong>Essential cookies</strong>
    <span>Required for the website to function.</span>
  </div>

  <span class="cookie-banner-required">
    Always active
  </span>
</div>
`

const COOKIE_ANALYTICS_DESCRIPTION = `
<span class="cookie-banner-option-content">
  <strong>Analytics cookies</strong>
  <span>Help us understand website usage.</span>
</span>
`

const COOKIE_MARKETING_DESCRIPTION = `
<span class="cookie-banner-option-content">
  <strong>Marketing cookies</strong>
  <span>Personalize advertising.</span>
</span>
`

export const COOKIE_CONSENT_BANNER_HTML = `
<div class="cookie-banner-container">
  <section class="cookie-banner">
    ${COOKIE_CONSENT_BANNER_HEADING}

    <div class="cookie-banner-preferences" hidden>
      ${COOKIE_ESSENTIAL_OPTION}

      <label class="cookie-banner-option">
        ${COOKIE_ANALYTICS_DESCRIPTION}

        <input
          class="cookie-banner-switch"
          type="checkbox"
          name="analytics"
        />
      </label>

      <label class="cookie-banner-option">
        ${COOKIE_MARKETING_DESCRIPTION}

        <input
          class="cookie-banner-switch"
          type="checkbox"
          name="marketing"
        />
      </label>
    </div>

    <div class="cookie-banner-actions">
      <button
        type="button"
        class="cookie-banner-customize"
        data-action="customize"
        aria-expanded="false"
      >
        Customize
      </button>

      <button
        type="button"
        class="cookie-banner-button"
        data-action="reject"
      >
        Reject all
      </button>

      <button
        type="button"
        class="cookie-banner-button"
        data-action="accept"
      >
        Accept all
      </button>

      <button
        type="button"
        class="cookie-banner-button cookie-banner-save"
        data-action="save"
        hidden
      >
        Save preferences
      </button>
    </div>
  </section>

  <div class="cookie-banner-result" hidden>
    <p class="cookie-banner-result-title">
      Preferences saved
    </p>

    <p class="cookie-banner-summary"></p>

    <button
      type="button"
      class="cookie-banner-button"
      data-action="manage"
    >
      Manage preferences
    </button>
  </div>
</div>
`

export const COOKIE_CONSENT_BANNER_CSS = `
.cookie-banner-container {
  width: 100%;

  container-name: cookie-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.cookie-banner-container [hidden] {
  display: none !important;
}

.cookie-banner {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 24px;

  width: 100%;
  padding: clamp(20px, 4cqi, 32px);

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

/* Heading */

.cookie-banner-heading {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.cookie-banner-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 48px;
  height: 48px;

  background: #f4f4f5;
  color: #52525b;

  border-radius: 10px;
}

.cookie-banner-content {
  display: flex;
  flex-direction: column;
  gap: 8px;

  min-width: 0;
}

.cookie-banner-title {
  margin: 0;

  font-size: clamp(1.125rem, 3cqi, 1.5rem);
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -0.025em;
}

.cookie-banner-description {
  max-width: 640px;
  margin: 0;

  color: #52525b;

  font-size: 0.875rem;
  line-height: 1.65;
}

.cookie-banner-privacy {
  align-self: flex-start;

  color: #52525b;

  font-size: 0.75rem;
  font-weight: 500;

  text-decoration: underline;
  text-underline-offset: 3px;
}

.cookie-banner-privacy:hover {
  color: #18181b;
}

/* Preferences */

.cookie-banner-preferences {
  display: flex;
  flex-direction: column;

  border-top: 1px solid #e4e4e7;
  border-bottom: 1px solid #e4e4e7;
}

.cookie-banner-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding: 16px 0;
}

.cookie-banner-option + .cookie-banner-option {
  border-top: 1px solid #f4f4f5;
}

label.cookie-banner-option {
  cursor: pointer;
}

.cookie-banner-option-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
}

.cookie-banner-option-content strong {
  color: #18181b;

  font-size: 0.8125rem;
  font-weight: 650;
}

.cookie-banner-option-content > span {
  color: #71717a;

  font-size: 0.75rem;
  line-height: 1.5;
}

.cookie-banner-required {
  color: #15803d;

  font-size: 0.6875rem;
  font-weight: 600;

  text-align: right;
}

/* Native checkbox styled as a switch */

.cookie-banner-switch {
  appearance: none;

  position: relative;

  box-sizing: border-box;

  flex-shrink: 0;

  width: 42px;
  height: 24px;
  margin: 0;

  background: #a1a1aa;

  border: 1px solid transparent;
  border-radius: 999px;

  cursor: pointer;

  transition: background 180ms ease;
}

.cookie-banner-switch::before {
  content: '';

  position: absolute;
  top: 2px;
  left: 2px;

  width: 18px;
  height: 18px;

  background: #ffffff;

  border-radius: 50%;

  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);

  transition: transform 180ms ease;
}

.cookie-banner-switch:checked {
  background: #4f46e5;
}

.cookie-banner-switch:checked::before {
  transform: translateX(18px);
}

/* Actions */

.cookie-banner-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.cookie-banner-button,
.cookie-banner-customize {
  box-sizing: border-box;

  min-height: 40px;
  padding: 10px 16px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 600;

  cursor: pointer;

  transition:
    background 150ms ease,
    border-color 150ms ease;
}

.cookie-banner-button:hover {
  background: #f4f4f5;

  border-color: #a1a1aa;
}

.cookie-banner-customize {
  margin-right: auto;

  background: transparent;
  color: #52525b;

  border-color: transparent;
}

.cookie-banner-customize:hover {
  background: #f4f4f5;
  color: #18181b;
}

.cookie-banner-save {
  background: #18181b;
  color: #ffffff;

  border-color: #18181b;
}

.cookie-banner-save:hover {
  background: #3f3f46;

  border-color: #3f3f46;
}

/* Saved preferences */

.cookie-banner-result {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  width: 100%;
  padding: 24px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 10px;

  text-align: center;
}

.cookie-banner-result-title {
  margin: 0;

  color: #15803d;

  font-size: 0.9375rem;
  font-weight: 650;
}

.cookie-banner-summary {
  margin: 0;

  color: #52525b;

  font-size: 0.75rem;
  line-height: 1.6;
}

.cookie-banner-container button:focus-visible,
.cookie-banner-container a:focus-visible,
.cookie-banner-container input:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

/* Responsive layout */

@container cookie-banner (max-width: 520px) {
  .cookie-banner {
    gap: 20px;
    padding: 20px 16px;
  }

  .cookie-banner-heading {
    gap: 12px;
  }

  .cookie-banner-icon {
    width: 40px;
    height: 40px;
  }

  .cookie-banner-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cookie-banner-customize,
  .cookie-banner-save {
    grid-column: 1 / -1;

    width: 100%;
    margin-right: 0;
  }
}

@container cookie-banner (max-width: 300px) {
  .cookie-banner-actions {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cookie-banner-container button,
  .cookie-banner-switch,
  .cookie-banner-switch::before {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cookie-banner-switch {
    appearance: auto;
  }

  .cookie-banner-switch::before {
    display: none;
  }
}
`

export const COOKIE_CONSENT_BANNER_JS = `
document.querySelectorAll('.cookie-banner-container').forEach(root => {
  const banner = root.querySelector('.cookie-banner');
  const panel = root.querySelector('.cookie-banner-preferences');
  const result = root.querySelector('.cookie-banner-result');
  const summary = root.querySelector('.cookie-banner-summary');

  const customize = root.querySelector('[data-action="customize"]');
  const reject = root.querySelector('[data-action="reject"]');
  const accept = root.querySelector('[data-action="accept"]');
  const save = root.querySelector('[data-action="save"]');
  const manage = root.querySelector('[data-action="manage"]');

  const analytics = root.querySelector('[name="analytics"]');
  const marketing = root.querySelector('[name="marketing"]');

  let preferences = {
    essential: true,
    analytics: false,
    marketing: false
  };

  function setCustomizing(open) {
    panel.hidden = !open;
    save.hidden = !open;

    customize.textContent = open ? 'Back' : 'Customize';
    customize.setAttribute('aria-expanded', String(open));
  }

  function applyPreferences(nextPreferences) {
    preferences = { ...nextPreferences };

    analytics.checked = preferences.analytics;
    marketing.checked = preferences.marketing;

    setCustomizing(false);

    summary.textContent =
      'Essential: on · Analytics: ' +
      (preferences.analytics ? 'on' : 'off') +
      ' · Marketing: ' +
      (preferences.marketing ? 'on' : 'off');

    banner.hidden = true;
    result.hidden = false;

    manage.focus();

    root.dispatchEvent(
      new CustomEvent('cookiepreferenceschange', {
        bubbles: true,
        detail: { ...preferences }
      })
    );
  }

  customize.addEventListener('click', () => {
    setCustomizing(panel.hidden);
  });

  reject.addEventListener('click', () => {
    applyPreferences({
      essential: true,
      analytics: false,
      marketing: false
    });
  });

  accept.addEventListener('click', () => {
    applyPreferences({
      essential: true,
      analytics: true,
      marketing: true
    });
  });

  save.addEventListener('click', () => {
    applyPreferences({
      essential: true,
      analytics: analytics.checked,
      marketing: marketing.checked
    });
  });

  manage.addEventListener('click', () => {
    analytics.checked = preferences.analytics;
    marketing.checked = preferences.marketing;

    banner.hidden = false;
    result.hidden = true;

    setCustomizing(true);

    customize.focus();
  });
});
`

/* Angular preview */

const COOKIE_CONSENT_BANNER_PREVIEW_HTML = `
<div class="cookie-banner-container">
  <section
    class="cookie-banner"
    [hidden]="!visible()"
    (click)="preventNavigation($event)"
  >
    ${COOKIE_CONSENT_BANNER_HEADING}

    <div
      class="cookie-banner-preferences"
      [hidden]="!customizing()"
    >
      ${COOKIE_ESSENTIAL_OPTION}

      <label class="cookie-banner-option">
        ${COOKIE_ANALYTICS_DESCRIPTION}

        <input
          #analyticsInput
          class="cookie-banner-switch"
          type="checkbox"
          name="analytics"
          [checked]="draft().analytics"
          (change)="setPreference(
            'analytics',
            analyticsInput.checked
          )"
        />
      </label>

      <label class="cookie-banner-option">
        ${COOKIE_MARKETING_DESCRIPTION}

        <input
          #marketingInput
          class="cookie-banner-switch"
          type="checkbox"
          name="marketing"
          [checked]="draft().marketing"
          (change)="setPreference(
            'marketing',
            marketingInput.checked
          )"
        />
      </label>
    </div>

    <div class="cookie-banner-actions">
      <button
        #customizeButton
        type="button"
        class="cookie-banner-customize"
        [attr.aria-expanded]="customizing()"
        (click)="toggleCustomization()"
      >
        {{ customizing() ? 'Back' : 'Customize' }}
      </button>

      <button
        type="button"
        class="cookie-banner-button"
        (click)="applyPreferences('reject', manageButton)"
      >
        Reject all
      </button>

      <button
        type="button"
        class="cookie-banner-button"
        (click)="applyPreferences('accept', manageButton)"
      >
        Accept all
      </button>

      <button
        type="button"
        class="cookie-banner-button cookie-banner-save"
        [hidden]="!customizing()"
        (click)="applyPreferences('custom', manageButton)"
      >
        Save preferences
      </button>
    </div>
  </section>

  <div
    class="cookie-banner-result"
    [hidden]="visible()"
  >
    <p class="cookie-banner-result-title">
      Preferences saved
    </p>

    <p class="cookie-banner-summary">
      Essential: on ·
      Analytics: {{ preferences().analytics ? 'on' : 'off' }} ·
      Marketing: {{ preferences().marketing ? 'on' : 'off' }}
    </p>

    <button
      #manageButton
      type="button"
      class="cookie-banner-button"
      (click)="managePreferences(customizeButton)"
    >
      Manage preferences
    </button>
  </div>
</div>
`

@Component({
  selector: 'app-cookie-consent-banner-preview',
  standalone: true,
  template: COOKIE_CONSENT_BANNER_PREVIEW_HTML,
  styles: [
    COOKIE_CONSENT_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class CookieConsentBannerPreview {
  private readonly injector = inject(Injector)

  protected readonly visible = signal(true)
  protected readonly customizing = signal(false)

  protected readonly preferences = signal<CookiePreferences>({
    ...DEFAULT_COOKIE_PREFERENCES
  })

  protected readonly draft = signal<CookiePreferences>({
    ...DEFAULT_COOKIE_PREFERENCES
  })

  protected toggleCustomization(): void {
    this.customizing.update(value => !value)
  }

  protected setPreference(
    key: 'analytics' | 'marketing',
    enabled: boolean
  ): void {
    this.draft.update(current => ({
      ...current,
      [key]: enabled
    }))
  }

  protected applyPreferences(
    choice: CookieChoice,
    manageButton: HTMLButtonElement
  ): void {
    let next: CookiePreferences

    switch (choice) {
      case 'accept':
        next = {
          essential: true,
          analytics: true,
          marketing: true
        }
        break

      case 'reject':
        next = {
          ...DEFAULT_COOKIE_PREFERENCES
        }
        break

      case 'custom':
        next = {
          ...this.draft()
        }
        break
    }

    this.preferences.set(next)
    this.draft.set({ ...next })

    this.customizing.set(false)
    this.visible.set(false)

    this.focusAfterRender(manageButton)
  }

  protected managePreferences(
    customizeButton: HTMLButtonElement
  ): void {
    this.draft.set({ ...this.preferences() })

    this.visible.set(true)
    this.customizing.set(true)

    this.focusAfterRender(customizeButton)
  }

  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }

  private focusAfterRender(element: HTMLElement): void {
    afterNextRender(
      () => element.focus(),
      { injector: this.injector }
    )
  }
}

export const COOKIE_CONSENT_BANNER_PRESET: ComponentPreset = {
  id: 'cookie-consent-banner',
  name: 'Cookie Consent Banner',
  description: 'A customizable cookie preference banner with accept, reject, save and manage controls.',
  subcategoryIds: ['functional'],

  html: COOKIE_CONSENT_BANNER_HTML,
  css: COOKIE_CONSENT_BANNER_CSS,
  javascript: COOKIE_CONSENT_BANNER_JS,
  previewComponent: CookieConsentBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 320,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Title & Save Button', hex: '#18181B' },
    { name: 'Description', hex: '#52525B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Button Border', hex: '#D4D4D8' },
    { name: 'Icon & Hover Surface', hex: '#F4F4F5' },
    { name: 'Switch Off', hex: '#A1A1AA' },
    { name: 'Switch On', hex: '#4F46E5' },
    { name: 'Save Hover', hex: '#3F3F46' },
    { name: 'Focus', hex: '#6366F1' },
    { name: 'Saved Status', hex: '#15803D' }
  ]
}