import { Pipe, PipeTransform } from "@angular/core"
import hljs from "highlight.js"
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';

hljs.registerLanguage('xml', xml)
hljs.registerLanguage('css', css)

@Pipe({
    name: 'syntaxHighlight',
    standalone: true,
    pure: true,
})
export class SyntaxHighlightPipe implements PipeTransform {
    transform(code: string, language: 'xml' | 'css'): string {
        return hljs.highlight(code, {
            language,
            ignoreIllegals: true,
        }).value
    }
}
