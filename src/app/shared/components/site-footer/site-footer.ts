import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, startWith, map } from 'rxjs';
import { CHANGELOG_ENTRIES } from '../../../data/changelog-data';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooterComponent {
  private readonly router = inject(Router)

  protected readonly currentYear = new Date().getFullYear()

  protected readonly currentVersion = CHANGELOG_ENTRIES[0]?.version

  readonly isLibraryRoute = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.router.url.startsWith('/library/'))
    ),
    { requireSync: true }
  )

  protected scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    })
  }
}
