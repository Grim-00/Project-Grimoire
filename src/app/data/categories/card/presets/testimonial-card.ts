import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const TESTIMONIAL_CARD_HTML = `
<figure class="testimonial-card">
  <div class="testimonial-rating" role="img" aria-label="5 out of 5 stars">
    ★★★★★
  </div>

  <blockquote>
    <p>
      “A fantastic toolkit for building modern interfaces.
      It makes development faster without sacrificing quality.”
    </p>
  </blockquote>

  <figcaption class="testimonial-author">
    <div class="testimonial-avatar" aria-hidden="true">
      JL
    </div>

    <div class="testimonial-info">
      <strong>Jordan Lee</strong>
      <span>UI Designer</span>
    </div>
  </figcaption>
</figure>
`

export const TESTIMONIAL_CARD_CSS = `
.testimonial-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 320px;
  margin: 0;
  padding: 24px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  font-family: system-ui, sans-serif;
}

.testimonial-rating {
  color: #b45309;

  font-size: 1.125rem;
  letter-spacing: 3px;
}

.testimonial-card blockquote {
  margin: 16px 0 24px;
}

.testimonial-card blockquote p {
  margin: 0;

  font-size: 0.95rem;
  line-height: 1.7;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;

  padding-top: 20px;

  border-top: 1px solid #e4e4e7;
}

.testimonial-avatar {
  display: grid;
  place-items: center;

  width: 42px;
  height: 42px;

  background: #f4f4f5;
  color: #52525b;

  border-radius: 50%;

  font-size: 0.875rem;
  font-weight: 600;

  flex-shrink: 0;
}

.testimonial-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.testimonial-info strong {
  font-size: 0.875rem;
  font-weight: 600;
}

.testimonial-info span {
  color: #71717a;
  font-size: 0.75rem;
}
`

@Component({
  selector: 'app-testimonial-card-preview',
  template: TESTIMONIAL_CARD_HTML,
  styles: [
    TESTIMONIAL_CARD_CSS,
    ':host { display: block; width: min(100%, 320px); }'
  ],
})
export class TestimonialCardPreview {}

export const TESTIMONIAL_CARD_PRESET: ComponentPreset = {
  id: 'testimonial-card',
  name: 'Testimonial Card',
  description: 'A testimonial card with rating, quotation and author information.',
  subcategoryIds: ['content'],

  html: TESTIMONIAL_CARD_HTML,
  css: TESTIMONIAL_CARD_CSS,
  previewComponent: TestimonialCardPreview,

  previewMinHeight: 380,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Rating', hex: '#B45309' },
    { name: 'Border', hex: '#E4E4E7' }
  ]
}