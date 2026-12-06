import { Component, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const RIPPLE_BUTTON_HTML = `
<button type="button" class="ripple-button">
  Click me
</button>
`

export const RIPPLE_BUTTON_CSS = `
.ripple-button {
  position: relative;
  overflow: hidden;

  padding: 12px 24px;

  background: #2563eb;
  color: #ffffff;

  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.ripple-button:hover {
  background: #1d4ed8;
}

.ripple-button:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

.ripple-button .ripple {
  position: absolute;

  background: rgba(255, 255, 255, 0.4);
  border-radius: 50%;

  pointer-events: none;

  animation: ripple-expand 600ms ease-out forwards;
}

@keyframes ripple-expand {
  from {
    transform: translate(-50%, -50%) scale(0);
    opacity: 1;
  }

  to {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ripple-button .ripple {
    display: none;
  }
}
`

export const RIPPLE_BUTTON_JS = `
document.querySelectorAll('.ripple-button').forEach(button => {
  button.addEventListener('click', event => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const rect = button.getBoundingClientRect();

    const x = event.detail ? event.clientX - rect.left : rect.width / 2;
    const y = event.detail ? event.clientY - rect.top : rect.height / 2;

    const radius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y)
    );

    const ripple = document.createElement('span');
    ripple.className = 'ripple';

    ripple.style.width = radius * 2 + 'px';
    ripple.style.height = radius * 2 + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    button.appendChild(ripple);

    ripple.addEventListener('animationend', () => ripple.remove(), {
      once: true
    });

    setTimeout(() => ripple.remove(), 700);
  });
});
`

@Component({
    selector: 'app-ripple-button-preview',
    template: `
    <button
      type="button"
      class="ripple-button"
      (click)="createRipple($event)"
    >
      Click me
      @for (ripple of ripples(); track ripple.id) {
        <span
          class="ripple"
          [style.width.px]="ripple.size"
          [style.height.px]="ripple.size"
          [style.left.px]="ripple.x"
          [style.top.px]="ripple.y"
          (animationend)="removeRipple(ripple.id)"
        ></span>
      }
    </button>
  `,
    styles: [RIPPLE_BUTTON_CSS],
})
export class RippleButtonPreview {
    protected readonly ripples = signal<
        { id: number; x: number; y: number; size: number }[]
    >([])

    private nextId = 0

    protected createRipple(event: MouseEvent): void {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

        const button = event.currentTarget as HTMLButtonElement
        const rect = button.getBoundingClientRect()

        const x = event.detail ? event.clientX - rect.left : rect.width / 2
        const y = event.detail ? event.clientY - rect.top : rect.height / 2

        const size = 2 * Math.hypot(
            Math.max(x, rect.width - x),
            Math.max(y, rect.height - y)
        )

        const id = this.nextId++

        this.ripples.update(ripples => [...ripples, { id, x, y, size }])
        setTimeout(() => this.removeRipple(id), 700)
    }

    protected removeRipple(id: number): void {
        this.ripples.update(ripples =>
            ripples.filter(ripple => ripple.id !== id)
        )
    }
}

export const RIPPLE_BUTTON_PRESET: ComponentPreset = {
    id: 'ripple-button',
    name: 'Ripple Button',
    description: 'A button with a click-position ripple animation.',
    subcategoryIds: ['animated'],
    html: RIPPLE_BUTTON_HTML,
    css: RIPPLE_BUTTON_CSS,
    javascript: RIPPLE_BUTTON_JS,
    previewComponent: RippleButtonPreview,
    previewColors: [
        { name: 'Background', hex: '#2563EB' },
        { name: 'Text', hex: '#FFFFFF' },
        { name: 'Hover', hex: '#1D4ED8' },
        { name: 'Focus', hex: '#2563EB' },
        { name: 'Ripple', hex: '#FFFFFF66' }
    ]
}

