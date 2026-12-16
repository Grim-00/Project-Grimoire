import { Component } from '@angular/core';
import { TerminalPanel } from '../../../shared/components/terminal-panel/terminal-panel';
import { ChangelogEntryComponent } from '../changelog-entry/changelog-entry';
import { CHANGELOG_ENTRIES } from '../../../data/changelog-data';

@Component({
  imports: [TerminalPanel, ChangelogEntryComponent],
  selector: 'app-changelog-page',
  styleUrl: './changelog-page.scss',
  templateUrl: './changelog-page.html',
})
export class ChangelogPage {
  protected readonly entries = CHANGELOG_ENTRIES
  protected readonly latestRelease = this.entries[0]
}
