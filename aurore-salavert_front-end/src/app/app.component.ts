import { installOverlayScrollbars } from './overlay-scrollbars';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { LocaleService } from './services/locale.service';
import { canonicalProjectSlug } from './services/project-slug';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  isLoading = false;

  private scrollbarCleanup?: () => void;

  ngAfterViewInit(): void {
    this.scrollbarCleanup = installOverlayScrollbars();
  }

  ngOnDestroy(): void {
    this.scrollbarCleanup?.();
  }

  constructor(private router: Router, @Inject(DOCUMENT) private document: Document, private localeService: LocaleService) {}

  ngOnInit() {
    this.document.documentElement.lang = this.localeService.getLocale();
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updateCanonical(event.urlAfterRedirects);
      }
      if (event instanceof NavigationStart) {
        this.isLoading = true;
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        setTimeout(() => {
          this.isLoading = false;
        }, 500);
      }
    });
  }

  private updateCanonical(route: string): void {
    const url = new URL(route, 'https://www.aurore-salavert.fr');
    const pathname = (url.pathname.replace(/\/$/, '') || '/').replace(/^\/project\/([^/]+)$/, (_, slug: string) => '/project/' + canonicalProjectSlug(slug));
    const current = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (url.searchParams.has('preview') || !(/^\/$|^\/privacy-policy$|^\/project\/[^/]+$/.test(pathname))) {
      current?.remove();
      return;
    }
    const canonical = current || this.document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://www.aurore-salavert.fr' + pathname;
    if (!current) this.document.head.appendChild(canonical);
  }
}
