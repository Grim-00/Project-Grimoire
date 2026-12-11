import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { SAND_ENVIRONMENT } from '../../../preview-environemnts'

const NEWSLETTER_BANNER_CONTENT = `
<div class="newsletter-banner-heading">
  <span class="newsletter-banner-icon">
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
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  </span>

  <div class="newsletter-banner-content">
    <h2 class="newsletter-banner-title">
      Stay in the loop.
    </h2>

    <p class="newsletter-banner-description">
      Get the latest news, updates and exclusive
      content directly in your inbox.
    </p>
  </div>
</div>
`

const NEWSLETTER_BANNER_FORM = `
<form
  class="newsletter-banner-form"
  action="/newsletter"
  method="post"
>
  <label class="newsletter-banner-field">
    <span>Email address</span>

    <input
      class="newsletter-banner-input"
      type="email"
      name="email"
      placeholder="you@example.com"
      autocomplete="email"
      required
    />
  </label>

  <button
    class="newsletter-banner-submit"
    type="submit"
  >
    Subscribe

    <svg
      width="17" height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </button>
</form>
`

const NEWSLETTER_BANNER_FOOTER = `
<p class="newsletter-banner-note">
  No spam. Unsubscribe at any time.

  <a href="/privacy">Privacy policy</a>
</p>
`

export const NEWSLETTER_BANNER_HTML = `
<div class="newsletter-banner-container">
  <section class="newsletter-banner">
    ${NEWSLETTER_BANNER_CONTENT}

    ${NEWSLETTER_BANNER_FORM}

    ${NEWSLETTER_BANNER_FOOTER}

    <p
      class="newsletter-banner-feedback"
      role="status"
    ></p>
  </section>
</div>
`

export const NEWSLETTER_BANNER_CSS = `
.newsletter-banner-container {
  width: 100%;

  container-name: newsletter-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.newsletter-banner {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 20px;

  width: 100%;
  padding: clamp(20px, 4cqi, 36px);

  background: #f5f0e6;
  color: #292524;

  border: 1px solid #d6cdc0;
  border-radius: 10px;
}

/* Heading */

.newsletter-banner-heading {
  display: flex;
  align-items: center;
  gap: 16px;
}

.newsletter-banner-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 52px;
  height: 52px;

  background: #e7dfd1;
  color: #57534e;

  border-radius: 10px;
}

.newsletter-banner-content {
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
}

.newsletter-banner-title {
  margin: 0;

  font-size: clamp(1.375rem, 3.5cqi, 2rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.newsletter-banner-description {
  margin: 0;

  color: #57534e;

  font-size: 0.8125rem;
  line-height: 1.6;
}

/* Form */

.newsletter-banner-form {
  display: flex;
  align-items: flex-end;
  gap: 12px;

  width: 100%;
}

.newsletter-banner-field {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;

  min-width: 0;

  color: #44403c;

  font-size: 0.75rem;
  font-weight: 600;
}

.newsletter-banner-input {
  box-sizing: border-box;

  width: 100%;
  min-width: 0;
  height: 46px;
  padding: 0 14px;

  background: #ffffff;
  color: #292524;

  border: 1px solid #d6cdc0;
  border-radius: 6px;

  font: inherit;
  font-size: 0.875rem;
  font-weight: 400;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.newsletter-banner-input::placeholder {
  color: #78716c;
}

.newsletter-banner-input:focus {
  outline: none;

  border-color: #78716c;

  box-shadow: 0 0 0 3px rgba(120, 113, 108, 0.2);
}

.newsletter-banner-input:user-invalid {
  border-color: #dc2626;
}

.newsletter-banner-input:user-invalid:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);
}

/* Submit button */

.newsletter-banner-submit {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  min-height: 46px;
  padding: 12px 20px;

  background: #292524;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  cursor: pointer;

  transition: background 150ms ease;
}

.newsletter-banner-submit:hover {
  background: #44403c;
}

.newsletter-banner-submit svg {
  flex-shrink: 0;

  transition: transform 150ms ease;
}

.newsletter-banner-submit:hover svg {
  transform: translateX(3px);
}

.newsletter-banner-submit:active {
  background: #1c1917;
}

/* Footer */

.newsletter-banner-note {
  margin: -4px 0 0;

  color: #57534e;

  font-size: 0.75rem;
  line-height: 1.6;
}

.newsletter-banner-note a {
  margin-left: 4px;

  color: #44403c;

  text-decoration: underline;
  text-underline-offset: 3px;
}

.newsletter-banner-note a:hover {
  color: #292524;
}

.newsletter-banner-submit:focus-visible,
.newsletter-banner-note a:focus-visible {
  outline: 2px solid #57534e;
  outline-offset: 4px;
}

/* Feedback */

.newsletter-banner-feedback {
  margin: 0;

  color: #166534;

  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.5;

  overflow-wrap: anywhere;
}

.newsletter-banner-feedback:empty {
  margin-top: -20px;
}

/* Responsive layout */

@container newsletter-banner (max-width: 480px) {
  .newsletter-banner {
    padding: 20px 16px;
  }

  .newsletter-banner-heading {
    align-items: flex-start;
    gap: 12px;
  }

  .newsletter-banner-icon {
    width: 42px;
    height: 42px;
  }

  .newsletter-banner-form {
    flex-direction: column;
    align-items: stretch;
  }

  .newsletter-banner-submit {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .newsletter-banner-input,
  .newsletter-banner-submit,
  .newsletter-banner-submit svg {
    transition: none;
  }

  .newsletter-banner-submit:hover svg {
    transform: none;
  }
}
`

export const NEWSLETTER_BANNER_JS = `
document.querySelectorAll('.newsletter-banner').forEach(root => {
  const form = root.querySelector('.newsletter-banner-form');
  const feedback = root.querySelector('.newsletter-banner-feedback');

  if (!form || !feedback) return;

  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const email = String(
      new FormData(form).get('email') ?? ''
    ).trim();

    feedback.textContent = '';

    const accepted = root.dispatchEvent(
      new CustomEvent('newslettersubmit', {
        bubbles: true,
        cancelable: true,
        detail: { email }
      })
    );

    if (accepted) {
      feedback.textContent =
        'Demo: email validated. No subscription was created.';
    }
  });

  form.addEventListener('input', () => {
    feedback.textContent = '';
  });
});
`

const NEWSLETTER_BANNER_PREVIEW_HTML = `
<div
  class="newsletter-banner-container"
  (click)="preventNavigation($event)"
  (submit)="onSubmit($event)"
  (input)="feedback.set('')"
>
  <section class="newsletter-banner">
    ${NEWSLETTER_BANNER_CONTENT}

    ${NEWSLETTER_BANNER_FORM}

    ${NEWSLETTER_BANNER_FOOTER}

    <p
      class="newsletter-banner-feedback"
      role="status"
    >{{ feedback() }}</p>
  </section>
</div>
`

@Component({
  selector: 'app-newsletter-banner-preview',
  standalone: true,
  template: NEWSLETTER_BANNER_PREVIEW_HTML,
  styles: [
    NEWSLETTER_BANNER_CSS,
    ':host { display: block; width: 100%; min-width: 0; }'
  ],
})
export class NewsletterBannerPreview {
  protected readonly feedback = signal('')

  protected onSubmit(event: Event): void {
    event.preventDefault()

    const form = event.target

    if (!(form instanceof HTMLFormElement)) return

    if (!form.reportValidity()) return

    this.feedback.set(
      'Demo: email validated. No subscription was created.'
    )
  }

  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }
}

export const NEWSLETTER_BANNER_PRESET: ComponentPreset = {
  id: 'newsletter-banner',
  name: 'Newsletter Banner',
  description: 'A responsive newsletter subscription banner with email validation, submission feedback and a custom integration event.',
  subcategoryIds: ['promotional', 'functional'],

  html: NEWSLETTER_BANNER_HTML,
  css: NEWSLETTER_BANNER_CSS,
  javascript: NEWSLETTER_BANNER_JS,
  previewComponent: NewsletterBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 300,

  previewEnvironments: [
    SAND_ENVIRONMENT
  ],

  defaultPreviewEnvironmentId: SAND_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#F5F0E6' },
    { name: 'Border', hex: '#D6CDC0' },
    { name: 'Icon Background', hex: '#E7DFD1' },
    { name: 'Title & CTA', hex: '#292524' },
    { name: 'Description', hex: '#57534E' },
    { name: 'Input Background & CTA Text', hex: '#FFFFFF' },
    { name: 'Placeholder & Focus', hex: '#78716C' },
    { name: 'CTA Hover', hex: '#44403C' },
    { name: 'CTA Active', hex: '#1C1917' },
    { name: 'Invalid', hex: '#DC2626' },
    { name: 'Feedback', hex: '#166534' }
  ]
}