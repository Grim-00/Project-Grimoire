import { Component, input, signal } from '@angular/core';
import { SyntaxHighlightPipe } from '../../../shared/pipes/syntax-highlight.pipe';

type CodeTab = 'html' | 'css' | 'scss' | 'javascript'

@Component({
  imports: [SyntaxHighlightPipe],
  selector: 'app-code-viewer',
  styleUrl: './code-viewer.scss',
  templateUrl: './code-viewer.html',
})
export class CodeViewer {
  readonly html = input.required<string>()
  readonly css = input.required<string>()
  readonly javascript = input<string>()

  protected readonly activeTab = signal<CodeTab>('html')

  protected selectTab(tab: CodeTab) {
    this.activeTab.set(tab)
  }
}
