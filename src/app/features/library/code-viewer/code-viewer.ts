import { Component, computed, input, signal } from '@angular/core';
import { SyntaxHighlightPipe } from '../../../shared/pipes/syntax-highlight.pipe';

type CodeTab = 'html' | 'css' | 'scss' | 'javascript'
type CopyState = 'idle' | 'copied' | 'error'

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
  protected readonly copyState = signal<CopyState>('idle')

  protected readonly activeTab = signal<CodeTab | null>(null)

  protected readonly isExpanded = computed(() => this.activeTab() !== null)

  protected selectTab(tab: CodeTab): void {
    this.activeTab.update(current => current === tab ? null : tab)
    this.copyState.set('idle')
  }

  protected toggleExpanded(): void {
    this.activeTab.update(current => current === null ? 'html' : null)
  }

  protected async copyCode(): Promise<void> {
    const tab = this.activeTab()
    let code: string

    switch(tab) {
      case 'html':
        code = this.html()
        break
      case 'css':
        code = this.css()
        break
      case 'javascript':
        code = this.javascript() ?? ''
        break
      default:
        return
    }
    
    try {
      await navigator.clipboard.writeText(code)

      if(this.activeTab() === tab) {
        this.copyState.set('copied')
      }
    } catch {
      if(this.activeTab() === tab) {
        this.copyState.set('error')
      }
    }
  }
}
