import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal
} from '@angular/core'

import type { ComponentPreset } from '../../../../models/components/component-preset'
import { DARK_ENVIRONMENT } from '../../../preview-environemnts'

const COUNTDOWN_BANNER_CONTENT = `
<div class="countdown-banner-content">
  <span class="countdown-banner-eyebrow">
    Limited-time offer
  </span>

  <h2 class="countdown-banner-title">
    The offer ends soon.
  </h2>

  <p class="countdown-banner-description">
    Save 40% on your annual subscription.
  </p>
</div>
`

export const COUNTDOWN_BANNER_HTML = `
<div class="countdown-banner-container">
  <section
    class="countdown-banner"
    data-deadline="2027-12-31T23:59:59Z"
  >
    <div class="countdown-banner-top">
      ${COUNTDOWN_BANNER_CONTENT}

      <a
        class="countdown-banner-cta"
        href="/pricing"
        hidden
      >
        Get the deal
      </a>
    </div>

    <div class="countdown-banner-timer" role="timer">
      <div class="countdown-banner-unit">
        <span data-unit="days">--</span>
        <span class="countdown-banner-label">Days</span>
      </div>

      <div class="countdown-banner-unit">
        <span data-unit="hours">--</span>
        <span class="countdown-banner-label">Hours</span>
      </div>

      <div class="countdown-banner-unit">
        <span data-unit="minutes">--</span>
        <span class="countdown-banner-label">Minutes</span>
      </div>

      <div class="countdown-banner-unit">
        <span data-unit="seconds">--</span>
        <span class="countdown-banner-label">Seconds</span>
      </div>
    </div>

    <p class="countdown-banner-status" role="status"></p>
  </section>
</div>
`

export const COUNTDOWN_BANNER_CSS = `
.countdown-banner-container {
  width: 100%;

  container-name: countdown-banner;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.countdown-banner {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 24px;

  width: 100%;
  padding: clamp(20px, 4cqi, 36px);

  background: #18181b;
  color: #ffffff;

  border: 1px solid #3f3f46;
  border-radius: 10px;
}

.countdown-banner-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
}

.countdown-banner-content {
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
}

.countdown-banner-eyebrow {
  color: #a3e635;

  font-size: 0.6875rem;
  font-weight: 650;
  letter-spacing: 1.5px;

  text-transform: uppercase;
}

.countdown-banner-title {
  margin: 0;

  font-size: clamp(1.375rem, 3.5cqi, 2rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.countdown-banner-description {
  margin: 0;

  color: #a1a1aa;

  font-size: 0.8125rem;
  line-height: 1.6;
}

/* Call to action */

.countdown-banner-cta {
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 12px 20px;

  background: #a3e635;
  color: #18181b;

  border-radius: 7px;

  font-size: 0.875rem;
  font-weight: 700;

  text-decoration: none;

  transition: background 150ms ease;
}

.countdown-banner-cta:hover {
  background: #bef264;
}

.countdown-banner-cta:focus-visible {
  outline: 2px solid #a3e635;
  outline-offset: 4px;
}

.countdown-banner-cta[hidden] {
  display: none;
}

/* Countdown */

.countdown-banner-timer {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  width: 100%;
}

.countdown-banner-unit {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;

  min-width: 0;
  padding: 16px 8px;

  background: #27272a;

  border: 1px solid #3f3f46;
  border-radius: 8px;

  text-align: center;
}

.countdown-banner-unit > span:first-child {
  font-size: clamp(1.5rem, 5cqi, 2.5rem);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  line-height: 1;

  overflow-wrap: anywhere;
}

.countdown-banner-label {
  color: #a1a1aa;

  font-size: 0.6875rem;
  font-weight: 500;
}

/* Expiration state */

.countdown-banner-status {
  margin: 0;

  color: #fbbf24;

  font-size: 0.8125rem;
  font-weight: 500;

  text-align: center;
}

.countdown-banner-status:empty {
  margin-top: -24px;
}

.countdown-banner[data-state="expired"]
  .countdown-banner-unit > span:first-child {
    color: #a1a1aa;
}

.countdown-banner[data-state="expired"]
  .countdown-banner-eyebrow {
    color: #fbbf24;
}

/* Responsive layout */

@container countdown-banner (max-width: 480px) {
  .countdown-banner {
    padding: 20px 16px;
  }

  .countdown-banner-top {
    align-items: stretch;
    flex-direction: column;

    gap: 16px;
  }

  .countdown-banner-timer {
    gap: 6px;
  }

  .countdown-banner-unit {
    padding: 14px 4px;
  }
}

@container countdown-banner (max-width: 300px) {
  .countdown-banner-timer {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .countdown-banner-cta {
    transition: none;
  }
}
`

export const COUNTDOWN_BANNER_JS = `
document.querySelectorAll('.countdown-banner').forEach(root => {
  const deadline = Date.parse(root.dataset.deadline ?? '');

  const status = root.querySelector('.countdown-banner-status');
  const cta = root.querySelector('.countdown-banner-cta');
  const title = root.querySelector('.countdown-banner-title');

  let timer;

  function setStatus(message) {
    if (status.textContent !== message) {
      status.textContent = message;
    }
  }

  function update() {
    if (!root.isConnected) {
      clearInterval(timer);
      return false;
    }

    if (!Number.isFinite(deadline)) {
      root.dataset.state = 'invalid';
      cta.hidden = true;

      setStatus('Invalid offer expiration date.');

      clearInterval(timer);
      return false;
    }

    const remaining = Math.max(
      0,
      Math.ceil((deadline - Date.now()) / 1000)
    );

    const values = {
      days: Math.floor(remaining / 86400),
      hours: Math.floor((remaining % 86400) / 3600),
      minutes: Math.floor((remaining % 3600) / 60),
      seconds: remaining % 60
    };

    Object.entries(values).forEach(([unit, value]) => {
      const element = root.querySelector(
        '[data-unit="' + unit + '"]'
      );

      if (element) {
        element.textContent = String(value).padStart(2, '0');
      }
    });

    const expired = remaining === 0;

    root.dataset.state = expired ? 'expired' : 'active';

    cta.hidden = expired;

    if (expired) {
      title.textContent = 'The offer has ended.';

      setStatus('This promotion is no longer available.');

      clearInterval(timer);
      return false;
    }

    return true;
  }

  if (update()) {
    timer = setInterval(update, 1000);
  }
});
`

/* Angular preview */

const DEMO_DURATION =
  2 * 86400 +
  14 * 3600 +
  38 * 60 +
  52

const COUNTDOWN_BANNER_PREVIEW_HTML = `
<div class="countdown-banner-container">
  <section
    class="countdown-banner"
    [attr.data-state]="expired() ? 'expired' : 'active'"
  >
    <div class="countdown-banner-top">
      <div class="countdown-banner-content">
        <span class="countdown-banner-eyebrow">
          Limited-time offer
        </span>

        <h2 class="countdown-banner-title">
          {{ expired()
            ? 'The offer has ended.'
            : 'The offer ends soon.' }}
        </h2>

        <p class="countdown-banner-description">
          Save 40% on your annual subscription.
        </p>
      </div>

      @if (!expired()) {
        <a
          class="countdown-banner-cta"
          href="/pricing"
          (click)="$event.preventDefault()"
        >
          Get the deal
        </a>
      }
    </div>

    <div class="countdown-banner-timer" role="timer">
      @for (unit of units(); track unit.label) {
        <div class="countdown-banner-unit">
          <span>{{ unit.value }}</span>

          <span class="countdown-banner-label">
            {{ unit.label }}
          </span>
        </div>
      }
    </div>

    <p class="countdown-banner-status" role="status">{{ expired() ? 'This promotion is no longer available.' : '' }}</p>
  </section>

  <div class="countdown-preview-controls">
    <button
      type="button"
      (click)="resetCountdown()"
    >
      Reset countdown
    </button>

    <button
      type="button"
      (click)="expireCountdown()"
    >
      Test expiration
    </button>
  </div>
</div>
`

const COUNTDOWN_BANNER_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

.countdown-preview-controls {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;

  margin-top: 16px;
}

.countdown-preview-controls button {
  padding: 8px 12px;

  background: #27272a;
  color: #e4e4e7;

  border: 1px solid #52525b;
  border-radius: 6px;

  font: 500 0.75rem system-ui, sans-serif;

  cursor: pointer;
}

.countdown-preview-controls button:hover {
  background: #3f3f46;
}

.countdown-preview-controls button:focus-visible {
  outline: 2px solid #a3e635;
  outline-offset: 3px;
}
`

@Component({
  selector: 'app-countdown-banner-preview',
  standalone: true,
  template: COUNTDOWN_BANNER_PREVIEW_HTML,
  styles: [
    COUNTDOWN_BANNER_CSS,
    COUNTDOWN_BANNER_PREVIEW_CSS
  ],
})
export class CountdownBannerPreview {
  private deadline = 0

  private timer: ReturnType<typeof setInterval> | null = null

  protected readonly remainingSeconds =
    signal(DEMO_DURATION)

  protected readonly expired = computed(
    () => this.remainingSeconds() === 0
  )

  protected readonly units = computed(() => {
    const remaining = this.remainingSeconds()

    return [
      {
        label: 'Days',
        value: this.format(Math.floor(remaining / 86400))
      },
      {
        label: 'Hours',
        value: this.format(
          Math.floor((remaining % 86400) / 3600)
        )
      },
      {
        label: 'Minutes',
        value: this.format(
          Math.floor((remaining % 3600) / 60)
        )
      },
      {
        label: 'Seconds',
        value: this.format(remaining % 60)
      }
    ]
  })

  constructor() {
    const destroyRef = inject(DestroyRef)

    afterNextRender(() => {
      this.startCountdown(DEMO_DURATION)
    })

    destroyRef.onDestroy(() => {
      this.stopTimer()
    })
  }

  protected resetCountdown(): void {
    this.startCountdown(DEMO_DURATION)
  }

  protected expireCountdown(): void {
    this.startCountdown(0)
  }

  private startCountdown(duration: number): void {
    this.stopTimer()

    this.deadline = Date.now() + duration * 1000

    this.updateCountdown()

    if (!this.expired()) {
      this.timer = setInterval(() => {
        this.updateCountdown()
      }, 1000)
    }
  }

  private updateCountdown(): void {
    const remaining = Math.max(
      0,
      Math.ceil((this.deadline - Date.now()) / 1000)
    )

    this.remainingSeconds.set(remaining)

    if (remaining === 0) {
      this.stopTimer()
    }
  }

  private stopTimer(): void {
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
  }

  private format(value: number): string {
    return String(value).padStart(2, '0')
  }
}

export const COUNTDOWN_BANNER_PRESET: ComponentPreset = {
  id: 'countdown-banner',
  name: 'Countdown Banner',
  description: 'A promotional banner with a live countdown, configurable expiration date and an expired state.',
  subcategoryIds: ['promotional', 'functional'],

  html: COUNTDOWN_BANNER_HTML,
  css: COUNTDOWN_BANNER_CSS,
  javascript: COUNTDOWN_BANNER_JS,
  previewComponent: CountdownBannerPreview,

  previewLayout: 'wide',
  previewMinHeight: 320,
  defaultPreviewEnvironmentId: DARK_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#18181B' },
    { name: 'Timer Surface', hex: '#27272A' },
    { name: 'Border', hex: '#3F3F46' },
    { name: 'Title & Numbers', hex: '#FFFFFF' },
    { name: 'Muted Text', hex: '#A1A1AA' },
    { name: 'Accent & CTA', hex: '#A3E635' },
    { name: 'CTA Hover', hex: '#BEF264' },
    { name: 'Expired Status', hex: '#FBBF24' }
  ]
}