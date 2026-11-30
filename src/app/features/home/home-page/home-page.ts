import { Component } from '@angular/core';
import { SiteFooterComponent } from '../../../shared/components/site-footer/site-footer';
import { SiteHeaderComponent } from '../../../shared/components/site-header/site-header';
import { HomeHeroComponent } from '../components/home-hero/home-hero';
import { HomeIntroductionComponent } from '../components/home-introduction/home-introduction';

@Component({
  selector: 'app-home-page',
  imports: [HomeHeroComponent, HomeIntroductionComponent],
  template: `
    
    <main id="main-content" tabindex="-1">
      <app-home-hero />
      <app-home-introduction />
    </main>
    
  `,
  styleUrl: './home-page.scss',
})
export class HomePageComponent { }
