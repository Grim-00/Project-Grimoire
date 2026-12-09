import { Component, ElementRef, inject, signal } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'
import { LIGHT_ENVIRONMENT } from '../../../preview-environemnts'

const SHOP_SEARCH_ICON = `
<svg width="20" height="20" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" aria-hidden="true">
  <circle cx="11" cy="11" r="7" />
  <path d="m16 16 5 5" />
</svg>
`

const SHOP_USER_ICON = `
<svg width="20" height="20" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" aria-hidden="true">
  <circle cx="12" cy="7" r="4" />
  <path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" />
</svg>
`

const SHOP_HEART_ICON = `
<svg width="20" height="20" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7
    10.9 4.6a5.5 5.5 0 0 0-7.8 7.8L12 21
    l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
</svg>
`

const SHOP_BAG_ICON = `
<svg width="20" height="20" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.8"
  stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <path d="M4 7h16l1 14H3L4 7Z" />
  <path d="M8 9V6a4 4 0 0 1 8 0v3" />
</svg>
`

const SHOP_SHIRT_ICON = `
<svg width="30" height="30" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="1.5"
  stroke-linejoin="round" aria-hidden="true">
  <path d="m8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4
    a4 4 0 0 1-8 0Z" />
</svg>
`

const SHOP_PROMOTION = `
<div class="shop-promotion">
  Free shipping on orders over $50
</div>
`

const SHOP_NAVIGATION = `
<a class="shop-brand" href="/">shop.</a>

<nav class="shop-navigation" aria-label="Shop navigation">
  <a href="/new">New arrivals</a>
  <a href="/collection">Collection</a>
  <a class="shop-sale-link" href="/sale">Sale</a>
</nav>
`

const SHOP_ACCOUNT_ACTIONS = `
<a
  class="shop-icon-button"
  href="/account"
  aria-label="My account"
>
  ${SHOP_USER_ICON}
</a>

<a
  class="shop-icon-button"
  href="/wishlist"
  aria-label="Wishlist"
>
  ${SHOP_HEART_ICON}
</a>
`

const SHOP_CART_BUTTON_CONTENT = `
${SHOP_BAG_ICON}
<span class="shop-cart-count" aria-hidden="true">2</span>
`

const SHOP_PANELS = `
<section
  class="shop-panel shop-panel--search"
  aria-label="Product search"
>
  <form
    class="shop-search-form"
    action="/search"
    method="get"
    role="search"
  >
    <input
      type="search"
      name="q"
      placeholder="Search products..."
      aria-label="Search products"
      autocomplete="off"
      required
    />

    <button type="submit" class="shop-primary-button">
      Search
    </button>
  </form>
</section>

<section
  class="shop-panel shop-panel--cart"
  aria-label="Shopping bag"
>
  <div class="shop-cart-heading">
    <h3>Shopping bag</h3>
    <span>2 items</span>
  </div>

  <div class="shop-cart-item">
    <div class="shop-product-image">
      ${SHOP_SHIRT_ICON}
    </div>

    <div class="shop-product-info">
      <strong>Essential T-shirt</strong>
      <span>White · M</span>
    </div>

    <span class="shop-product-price">$25.00</span>
  </div>

  <div class="shop-cart-item">
    <div class="shop-product-image">
      ${SHOP_BAG_ICON}
    </div>

    <div class="shop-product-info">
      <strong>Canvas Tote Bag</strong>
      <span>Natural</span>
    </div>

    <span class="shop-product-price">$20.00</span>
  </div>

  <div class="shop-cart-total">
    <span>Subtotal</span>
    <strong>$45.00</strong>
  </div>

  <a class="shop-primary-button" href="/cart">
    View shopping bag
  </a>
</section>
`

export const ECOMMERCE_HEADER_HTML = `
<div class="shop-container" data-open="none">
  ${SHOP_PROMOTION}

  <header class="shop-header">
    ${SHOP_NAVIGATION}

    <div class="shop-actions">
      <button
        type="button"
        class="shop-icon-button"
        data-toggle="search"
        aria-label="Search products"
        aria-expanded="false"
      >
        ${SHOP_SEARCH_ICON}
      </button>

      ${SHOP_ACCOUNT_ACTIONS}

      <button
        type="button"
        class="shop-icon-button shop-cart-button"
        data-toggle="cart"
        aria-label="Shopping bag, 2 items"
        aria-expanded="false"
      >
        ${SHOP_CART_BUTTON_CONTENT}
      </button>
    </div>
  </header>

  ${SHOP_PANELS}
</div>
`

export const ECOMMERCE_HEADER_CSS = `
.shop-container {
  width: 100%;

  container-name: shop;
  container-type: inline-size;

  font-family: system-ui, sans-serif;
}

.shop-promotion {
  box-sizing: border-box;

  padding: 9px 16px;

  background: #18181b;
  color: #ffffff;

  font-size: 0.75rem;
  font-weight: 500;

  text-align: center;
}

.shop-header {
  box-sizing: border-box;

  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;

  width: 100%;
  padding: 18px 24px;

  background: #ffffff;

  border: 1px solid #e4e4e7;
  border-top: none;
}

.shop-brand {
  justify-self: start;

  color: #18181b;

  font-size: 1.75rem;
  font-weight: 850;
  letter-spacing: -1.5px;

  text-decoration: none;
}

.shop-navigation {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.shop-navigation a {
  color: #52525b;

  font-size: 0.875rem;
  font-weight: 500;

  text-decoration: none;
  white-space: nowrap;
}

.shop-navigation a:hover {
  color: #18181b;

  text-decoration: underline;
  text-underline-offset: 5px;
}

.shop-navigation .shop-sale-link {
  color: #be123c;
  font-weight: 650;
}

.shop-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;

  min-width: 0;
}

.shop-icon-button {
  position: relative;

  display: grid;
  place-items: center;

  box-sizing: border-box;

  width: 36px;
  height: 36px;
  padding: 0;

  flex-shrink: 0;

  background: transparent;
  color: #18181b;

  border: none;
  border-radius: 6px;

  text-decoration: none;

  cursor: pointer;

  transition: background 150ms ease;
}

.shop-icon-button:hover,
.shop-icon-button[aria-expanded="true"] {
  background: #f4f4f5;
}

.shop-cart-count {
  position: absolute;
  top: -1px;
  right: -3px;

  display: grid;
  place-items: center;

  width: 17px;
  height: 17px;

  background: #18181b;
  color: #ffffff;

  border: 2px solid #ffffff;
  border-radius: 50%;

  font-size: 0.625rem;
  font-weight: 700;
}

.shop-container a:focus-visible,
.shop-container button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 3px;
}

/* Shared panels */

.shop-panel {
  box-sizing: border-box;

  display: none;

  margin-top: 8px;
  padding: 18px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 8px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.shop-container[data-open="search"] .shop-panel--search,
.shop-container[data-open="cart"] .shop-panel--cart {
  display: flex;
}

/* Search panel */

.shop-search-form {
  display: flex;
  align-items: stretch;
  gap: 10px;

  width: 100%;
  max-width: 560px;
  margin: 0 auto;
}

.shop-search-form input {
  box-sizing: border-box;

  flex: 1;
  width: 100%;
  min-width: 0;
  padding: 12px 14px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #d4d4d8;
  border-radius: 6px;

  font: inherit;
  font-size: 0.875rem;
}

.shop-search-form input::placeholder {
  color: #71717a;
}

.shop-search-form input:focus {
  outline: 2px solid #6366f1;
  outline-offset: 1px;
}

/* Cart panel */

.shop-panel--cart {
  flex-direction: column;
  gap: 16px;

  width: min(100%, 340px);
  margin-left: auto;
}

.shop-cart-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.shop-cart-heading h3 {
  margin: 0;

  font-size: 1rem;
  font-weight: 650;
}

.shop-cart-heading > span {
  color: #71717a;
  font-size: 0.75rem;
}

.shop-cart-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.shop-product-image {
  display: grid;
  place-items: center;
  flex-shrink: 0;

  width: 52px;
  height: 52px;

  background: #f4f4f5;
  color: #52525b;

  border-radius: 6px;
}

.shop-product-info {
  display: flex;
  flex-direction: column;
  gap: 4px;

  flex: 1;
  min-width: 0;

  font-size: 0.8125rem;
  overflow-wrap: anywhere;
}

.shop-product-info strong {
  font-weight: 600;
}

.shop-product-info > span {
  color: #71717a;
  font-size: 0.75rem;
}

.shop-product-price {
  font-size: 0.8125rem;
  font-weight: 600;
  white-space: nowrap;
}

.shop-cart-total {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding-top: 16px;

  border-top: 1px solid #e4e4e7;

  font-size: 0.875rem;
}

/* Primary button */

.shop-primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;

  padding: 12px 16px;

  background: #18181b;
  color: #ffffff;

  border: none;
  border-radius: 6px;

  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;

  text-align: center;
  text-decoration: none;

  cursor: pointer;

  transition: background 150ms ease;
}

.shop-primary-button:hover {
  background: #3f3f46;
}

/* Responsive layout */

@container shop (max-width: 780px) {
  .shop-header {
    grid-template-columns: minmax(0, 1fr) auto;

    gap: 16px;
    padding: 16px;
  }

  .shop-navigation {
    grid-column: 1 / -1;
    grid-row: 2;

    padding-top: 16px;

    border-top: 1px solid #e4e4e7;
  }
}

@container shop (max-width: 340px) {
  .shop-header {
    grid-template-columns: minmax(0, 1fr);

    justify-items: center;
    gap: 12px;
  }

  .shop-brand {
    justify-self: center;
  }

  .shop-actions {
    grid-row: 2;
    justify-content: center;
  }

  .shop-navigation {
    grid-row: 3;

    width: 100%;
    gap: 12px;
  }

  .shop-search-form {
    flex-direction: column;
  }

  .shop-panel--cart {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shop-container button,
  .shop-container a {
    transition: none;
  }
}
`

export const ECOMMERCE_HEADER_JS = `
document.querySelectorAll('.shop-container').forEach(root => {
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

  const search = root.querySelector('.shop-search-form');

  search?.addEventListener('submit', event => {
    const query = String(
      new FormData(search).get('q') ?? ''
    ).trim();

    if (!query) {
      event.preventDefault();
      return;
    }

    const accepted = root.dispatchEvent(
      new CustomEvent('shopsearch', {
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

const ECOMMERCE_HEADER_PREVIEW_HTML = `
<div
  #root
  class="shop-container"
  [attr.data-open]="openPanel()"
  (keydown.escape)="closePanel(root, $event)"
  (click)="preventNavigation($event)"
  (submit)="onSearch($event)"
>
  ${SHOP_PROMOTION}

  <header class="shop-header">
    ${SHOP_NAVIGATION}

    <div class="shop-actions">
      <button
        type="button"
        class="shop-icon-button"
        data-toggle="search"
        aria-label="Search products"
        [attr.aria-expanded]="openPanel() === 'search'"
        (click)="togglePanel('search')"
      >
        ${SHOP_SEARCH_ICON}
      </button>

      ${SHOP_ACCOUNT_ACTIONS}

      <button
        type="button"
        class="shop-icon-button shop-cart-button"
        data-toggle="cart"
        aria-label="Shopping bag, 2 items"
        [attr.aria-expanded]="openPanel() === 'cart'"
        (click)="togglePanel('cart')"
      >
        ${SHOP_CART_BUTTON_CONTENT}
      </button>
    </div>
  </header>

  ${SHOP_PANELS}

  @if (searchMessage()) {
    <p class="shop-preview-message" role="status">
      {{ searchMessage() }}
    </p>
  }
</div>
`

const ECOMMERCE_HEADER_PREVIEW_CSS = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
}

.shop-preview-message {
  margin: 12px 0 0;
  padding: 10px 12px;

  background: #ffffff;
  color: #52525b;

  border: 1px solid #e4e4e7;
  border-radius: 6px;

  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
`

type ShopPanel = 'none' | 'search' | 'cart'

@Component({
  selector: 'app-ecommerce-header-preview',
  standalone: true,
  template: ECOMMERCE_HEADER_PREVIEW_HTML,
  styles: [
    ECOMMERCE_HEADER_CSS,
    ECOMMERCE_HEADER_PREVIEW_CSS
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)'
  }
})
export class EcommerceHeaderPreview {
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef)

  protected readonly openPanel =
    signal<ShopPanel>('none')

  protected readonly searchMessage = signal('')

  protected togglePanel(
    panel: Exclude<ShopPanel, 'none'>
  ): void {
    this.openPanel.update(current =>
      current === panel ? 'none' : panel
    )

    this.searchMessage.set('')
  }

  protected closePanel(
    root: HTMLElement,
    event: Event
  ): void {
    const panel = this.openPanel()

    if (panel === 'none') return

    event.preventDefault()

    this.openPanel.set('none')
    this.searchMessage.set('')

    root
      .querySelector<HTMLButtonElement>(
        '[data-toggle="' + panel + '"]'
      )
      ?.focus()
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (
      event.target instanceof Node &&
      !this.host.nativeElement.contains(event.target)
    ) {
      this.openPanel.set('none')
      this.searchMessage.set('')
    }
  }

  protected preventNavigation(event: MouseEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('a')
    ) {
      event.preventDefault()
    }
  }

  protected onSearch(event: Event): void {
    event.preventDefault()

    if (!(event.target instanceof HTMLFormElement)) return

    const query = String(
      new FormData(event.target).get('q') ?? ''
    ).trim()

    if (!query) return

    this.searchMessage.set('Searching products: ' + query)
  }
}

export const ECOMMERCE_HEADER_PRESET: ComponentPreset = {
  id: 'ecommerce-header',
  name: 'E-commerce Header',
  description: 'A responsive shop header with promotional banner, product search and shopping bag preview.',
  subcategoryIds: ['functional'],

  html: ECOMMERCE_HEADER_HTML,
  css: ECOMMERCE_HEADER_CSS,
  javascript: ECOMMERCE_HEADER_JS,
  previewComponent: EcommerceHeaderPreview,

  previewLayout: 'wide',
  previewMinHeight: 400,
  defaultPreviewEnvironmentId: LIGHT_ENVIRONMENT.id,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Brand & CTA', hex: '#18181B' },
    { name: 'Navigation', hex: '#52525B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Border', hex: '#E4E4E7' },
    { name: 'Input Border', hex: '#D4D4D8' },
    { name: 'Hover Surface', hex: '#F4F4F5' },
    { name: 'Sale', hex: '#BE123C' },
    { name: 'Focus', hex: '#6366F1' },
    { name: 'CTA Hover', hex: '#3F3F46' }
  ]
}