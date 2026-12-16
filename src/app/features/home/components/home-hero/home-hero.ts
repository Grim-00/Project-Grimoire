import { Component } from '@angular/core';
import { TerminalPanel } from '../../../../shared/components/terminal-panel/terminal-panel';

@Component({
  selector: 'app-home-hero',
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss',
  imports: [TerminalPanel],
})
export class HomeHeroComponent {}
