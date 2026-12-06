import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const PROFILE_CARD_HTML = `
<article class="profile-card">
  <div class="profile-avatar" aria-hidden="true">
    AM
  </div>

  <h3>Alex Morgan</h3>

  <span class="profile-role">
    Frontend Developer
  </span>

  <p>
    Building thoughtful digital experiences
    with clean and accessible interfaces.
  </p>

  <button type="button" class="profile-button">
    View profile
  </button>
</article>
`

export const PROFILE_CARD_CSS = `
.profile-card {
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  max-width: 290px;
  padding: 28px 24px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  font-family: system-ui, sans-serif;
  text-align: center;
}

.profile-avatar {
  display: grid;
  place-items: center;

  width: 72px;
  height: 72px;

  background: #e0e7ff;
  color: #4f46e5;

  border-radius: 50%;

  font-size: 1.5rem;
  font-weight: 600;
}

.profile-card h3 {
  margin: 16px 0 4px;

  font-size: 1.125rem;
  font-weight: 600;
}

.profile-role {
  color: #71717a;
  font-size: 0.875rem;
}

.profile-card p {
  margin: 16px 0 20px;

  color: #52525b;
  font-size: 0.875rem;
  line-height: 1.6;
}

.profile-button {
  width: 100%;
  padding: 10px 20px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  font-family: inherit;
  font-weight: 500;

  cursor: pointer;
}

.profile-button:hover {
  background: #3f3f46;
}

.profile-button:focus-visible {
  outline: 2px solid #71717a;
  outline-offset: 3px;
}
`

@Component({
  selector: 'app-profile-card-preview',
  template: PROFILE_CARD_HTML,
  styles: [
    PROFILE_CARD_CSS,
    ':host { display: block; width: min(100%, 290px); }'
  ],
})
export class ProfileCardPreview {}

export const PROFILE_CARD_PRESET: ComponentPreset = {
  id: 'profile-card',
  name: 'Profile Card',
  description: 'A centered profile card with avatar and user information.',
  subcategoryIds: ['content'],

  html: PROFILE_CARD_HTML,
  css: PROFILE_CARD_CSS,
  previewComponent: ProfileCardPreview,

  previewMinHeight: 400,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Avatar Background', hex: '#E0E7FF' },
    { name: 'Accent', hex: '#4F46E5' }
  ]
}