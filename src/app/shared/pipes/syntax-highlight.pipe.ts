import { Pipe, PipeTransform } from "@angular/core"
import hljs from "highlight.js"
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';

hljs.registerLanguage('xml', xml)
hljs.registerLanguage('css', css)
hljs.registerLanguage('scss', css)
hljs.registerLanguage('javascript', javascript)

@Pipe({
    name: 'syntaxHighlight',
    standalone: true,
    pure: true,
})
export class SyntaxHighlightPipe implements PipeTransform {
    transform(code: string, language: 'xml' | 'css' | 'scss' | 'javascript'): string {
        return hljs.highlight(code, {
            language,
            ignoreIllegals: true,
        }).value
    }
}
