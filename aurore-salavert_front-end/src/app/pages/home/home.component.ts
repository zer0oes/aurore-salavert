import { Component, OnInit } from '@angular/core';
import { MenuService } from '@app/services/menu.service';
import { Meta, Title } from '@angular/platform-browser';
import { LocaleService } from '@app/services/locale.service';
import { HOME_SEO, updatePageSeo } from '@app/services/page-seo';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  menuItems: any[] = [];
  get english(): boolean { return this.localeService.getLocale() === 'en'; }

  constructor(private menuService: MenuService, private metaService: Meta, private titleService: Title, private localeService: LocaleService) {}

  ngOnInit(): void {
    this.menuService.getMenuItems().subscribe((items: any[]) => {
      this.menuItems = items;
    });

    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 600);
    }

    const locale = this.english ? 'en' : 'fr';
    const seo = HOME_SEO[locale];
    updatePageSeo(this.titleService, this.metaService, seo.title, seo.description, '/', locale);
  }
}