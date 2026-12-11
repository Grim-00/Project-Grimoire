import { Injectable } from "@angular/core";
import { PRESET_SEARCH_INDEX } from "../data/preset-search-index.generated";
import { PresetSearchEntry } from "../models/components/preset-search-entry";

@Injectable({ providedIn: 'root' })
export class PresetSearchService {
    private readonly entries = PRESET_SEARCH_INDEX

    search(query: string): readonly PresetSearchEntry[] {
        const normalizedQuery = this.normalize(query)

        if(!normalizedQuery) return []

        const tokens = normalizedQuery.split(' ')

        return this.entries
            .map(entry => ({
                entry, score: this.calculateScore(entry, normalizedQuery, tokens)
            }))
            .filter(result => result.score > 0)
            .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
            .map(result => result.entry)
    }

    private normalize(value: string): string {
        return value.toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
    }

    private calculateScore(entry: PresetSearchEntry, query: string, tokens: readonly string[]): number {
        const name = this.normalize(entry.name)
        const category = this.normalize(entry.categoryId)
        const description = this.normalize(entry.description)
        
        const searchableText = `${name} ${category} ${description}`

        if(!tokens.every(token => searchableText.includes(token))) return 0

        if(name === query) return 100
        if(name.startsWith(query)) return 80
        if(name.includes(query)) return 60

        if(tokens.every(token => name.includes(token))) return 50

        if(category === query) return 40

        return 20
    }
}