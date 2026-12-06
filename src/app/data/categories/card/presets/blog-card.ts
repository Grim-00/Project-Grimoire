import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const BLOG_CARD_HTML = `
<article class="blog-card">
  <div class="blog-cover">
    <svg
      viewBox="0 0 300 160"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="300" height="160" fill="#e0e7ff"/>
      <circle cx="245" cy="35" r="70" fill="#a5b4fc"/>

      <g transform="rotate(-8 150 80)">
        <rect x="65" y="20" width="170" height="130" rx="8" fill="#ffffff"/>
        <rect x="80" y="35" width="140" height="24" rx="4" fill="#6366f1"/>
        <rect x="80" y="70" width="65" height="50" rx="4" fill="#c7d2fe"/>
        <rect x="155" y="70" width="65" height="50" rx="4" fill="#a5b4fc"/>
        <rect x="80" y="130" width="100" height="6" rx="3" fill="#e4e4e7"/>
      </g>
    </svg>
  </div>

  <div class="blog-content">
    <div class="blog-meta">
      <span class="blog-category">Design</span>
      <span>5 min read</span>
    </div>

    <h3>Building better interfaces</h3>

    <p>
      Discover the small design details that
      make a big difference in user experience.
    </p>

    <button type="button" class="blog-link">
      Read article
      <span aria-hidden="true">→</span>
    </button>
  </div>
</article>
`

export const BLOG_CARD_CSS = `
.blog-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 320px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  overflow: hidden;

  font-family: system-ui, sans-serif;
}

.blog-cover {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.blog-cover svg,
.blog-cover img {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;
}

.blog-content {
  padding: 20px;
}

.blog-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;

  color: #71717a;
  font-size: 0.75rem;
}

.blog-category {
  padding: 4px 8px;

  background: #eef2ff;
  color: #4f46e5;

  border-radius: 4px;

  font-weight: 600;
}

.blog-card h3 {
  margin: 14px 0 8px;

  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.4;
}

.blog-card p {
  margin: 0 0 20px;

  color: #71717a;
  font-size: 0.875rem;
  line-height: 1.6;
}

.blog-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 0;

  background: transparent;
  color: #4f46e5;

  border: none;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  cursor: pointer;
}

.blog-link span {
  transition: transform 150ms ease;
}

.blog-link:hover span {
  transform: translateX(4px);
}

.blog-link:focus-visible {
  outline: 2px solid #4f46e5;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .blog-link span {
    transition: none;
  }

  .blog-link:hover span {
    transform: none;
  }
}
`

@Component({
  selector: 'app-blog-card-preview',
  template: BLOG_CARD_HTML,
  styles: [
    BLOG_CARD_CSS,
    ':host { display: block; width: min(100%, 320px); }'
  ],
})
export class BlogCardPreview {}

export const BLOG_CARD_PRESET: ComponentPreset = {
  id: 'blog-card',
  name: 'Blog Card',
  description: 'An editorial card with cover image, category and article details.',
  subcategoryIds: ['content'],

  html: BLOG_CARD_HTML,
  css: BLOG_CARD_CSS,
  previewComponent: BlogCardPreview,

  previewMinHeight: 460,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Category Background', hex: '#EEF2FF' },
    { name: 'Accent', hex: '#4F46E5' }
  ]
}