export interface ChangelogEntry {
    readonly version: string
    readonly date?: string
    readonly title: string
    readonly description: string

    readonly added?: readonly string[]
    readonly changed?: readonly string[]
    readonly fixed?: readonly string[]
    readonly removed?: readonly string[]
}

export type ChangelogChangeType =
    | 'added'
    | 'changed'
    | 'fixed'
    | 'removed'

export interface ChangelogChangeGroup {
    readonly id: ChangelogChangeType
    readonly label: string
    readonly symbol: string
    readonly items: readonly string[]
}