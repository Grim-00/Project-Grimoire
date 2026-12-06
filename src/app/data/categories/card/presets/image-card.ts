import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const IMAGE_CARD_HTML = `
<figure class="image-card">
  <svg
    class="image-card-media"
    viewBox="0 0 320 240"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Mountain landscape at sunset"
  >
    <rect width="320" height="240" fill="#a5c5c6"/>

    <circle cx="250" cy="55" r="28" fill="#fef3c7"/>

    <path
      d="M0 155 L95 30 L185 155 L250 75 L320 160 V240 H0 Z"
      fill="#668c8c"
    />

    <path
      d="M55 83 L95 30 L136 87 L95 65 Z"
      fill="#e7eeee"
    />

    <path
      d="M0 190 L70 120 L150 180 L225 125 L320 190 V240 H0 Z"
      fill="#365b59"
    />

    <path
      d="M0 215 L80 175 L180 220 L260 175 L320 210 V240 H0 Z"
      fill="#23413f"
    />
  </svg>

  <figcaption class="image-card-content">
    <span class="image-card-category">Explore</span>

    <h3>Beyond the mountains</h3>

    <p>Discover a world beyond the ordinary.</p>
  </figcaption>
</figure>
`

export const IMAGE_CARD_CSS = `
.image-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;

  box-sizing: border-box;

  width: 100%;
  max-width: 320px;
  aspect-ratio: 4 / 3;
  margin: 0;

  background: #23413f;
  color: #ffffff;

  border-radius: 12px;

  font-family: system-ui, sans-serif;
}

.image-card-media {
  position: absolute;
  inset: 0;

  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;

  transition: transform 500ms ease;
}

.image-card::after {
  content: '';

  position: absolute;
  inset: 0;

  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.85),
    rgba(0, 0, 0, 0.3) 50%,
    transparent 80%
  );

  pointer-events: none;
}

.image-card-content {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;

  padding: 24px;

  z-index: 1;
}

.image-card-category {
  color: #d1e5df;

  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.image-card h3 {
  margin: 6px 0;

  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}

.image-card p {
  margin: 0;

  color: #e2e8f0;
  font-size: 0.8rem;
  line-height: 1.5;
}

.image-card:hover .image-card-media {
  transform: scale(1.08);
}

@media (max-width: 480px) {
  .image-card-content {
    padding: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .image-card-media {
    transition: none;
  }

  .image-card:hover .image-card-media {
    transform: none;
  }
}
`

@Component({
  selector: 'app-image-card-preview',
  template: IMAGE_CARD_HTML,
  styles: [
    IMAGE_CARD_CSS,
    ':host { display: block; width: min(100%, 320px); }'
  ],
})
export class ImageCardPreview {}

export const IMAGE_CARD_PRESET: ComponentPreset = {
  id: 'image-card',
  name: 'Image Card',
  description: 'An immersive image card with overlay text and a smooth zoom effect.',
  subcategoryIds: ['content', 'animated'],

  html: IMAGE_CARD_HTML,
  css: IMAGE_CARD_CSS,
  previewComponent: ImageCardPreview,

  previewMinHeight: 340,

  previewColors: [
    { name: 'Text', hex: '#FFFFFF' },
    { name: 'Muted Text', hex: '#E2E8F0' },
    { name: 'Category', hex: '#D1E5DF' },
    { name: 'Overlay', hex: '#000000D9' }
  ]
}