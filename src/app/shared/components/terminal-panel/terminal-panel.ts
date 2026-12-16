import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-terminal-panel',
  styleUrl: './terminal-panel.scss',
  templateUrl: './terminal-panel.html',
})
export class TerminalPanel {
  readonly headingId = input.required<string>()

  readonly terminalLabel = input('grim@local: ~/grimoire')
}
