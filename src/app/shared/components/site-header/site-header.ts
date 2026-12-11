import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeaderComponent {
  private readonly router = inject(Router);

  readonly isLibraryRoute = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.router.url.startsWith('/library/'))
    ),
    { requireSync: true }
  );

  protected readonly mobileMenuOpen = signal(false)

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update(open => !open)
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false)
  }

  protected onMenuEscape(
    event: Event,
    toggle: HTMLButtonElement
  ): void {
    if (!this.mobileMenuOpen()) return

    if (toggle.offsetParent === null) return

    event.preventDefault()

    this.closeMobileMenu()

    toggle.focus()
  }
}
