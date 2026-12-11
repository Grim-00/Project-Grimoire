/**
 * Interface used to search components in the /library/(category) tab.
 * Use this to avoid destroying lazy loading architecture.
 */
export interface PresetSearchEntry {
    readonly id: string
    readonly name: string
    readonly description: string
    readonly categoryId: string
}