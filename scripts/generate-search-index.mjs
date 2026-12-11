import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from "@angular/compiler-cli";
import ts from "typescript";

const categoriesPath = resolve('src/app/data/categories')
const outputPath = resolve('src/app/data/preset-search-index.generated.ts')

const entries = []

function parseFile(path) {
    return ts.createSourceFile(
        path,
        readFileSync(path, 'utf8'),
        ts.ScriptTarget.Latest,
        true
    )
}

function getObjects(source) {
    const objects = new Map()

    for (const statement of source.statements) {
        if (!ts.isVariableStatement(statement)) continue

        for (const declaration of statement.declarationList.declarations) {
            if (ts.isIdentifier(declaration.name) && declaration.initializer && ts.isObjectLiteralExpression(declaration.initializer)) {
                objects.set(declaration.name.text, declaration.initializer)
            }
        }
    }

    return objects
}

function getProperty(object, name) {
    return object.properties.find(property =>
        ts.isPropertyAssignment(property) &&
        (
            ts.isIdentifier(property.name) ||
            ts.isStringLiteral(property.name)
        ) &&
        property.name.text === name
    )?.initializer
}

function getString(object, propertyName) {
    const property = getProperty(object, propertyName)

    if (!property || !ts.isStringLiteralLike(property)) {
        throw new Error(
            `Invalid or missing property: ${propertyName}`
        )
    }

    return property.text
}

for (const directory of readdirSync(categoriesPath, {
    withFileTypes: true
})) {
    if (!directory.isDirectory()) continue

    const categoryId = directory.name
    const categoryPath = join(categoriesPath, categoryId)

    const categoryFile = readdirSync(categoryPath)
        .find(file => file.endsWith('.category.ts'))

    if (!categoryFile) continue

    // Find the presets registered in the category.

    const categorySource = parseFile(
        join(categoryPath, categoryFile)
    )

    const categoryObject = [...getObjects(categorySource).values()]
        .find(object => {
            const presets = getProperty(object, 'presets')
            return presets && ts.isArrayLiteralExpression(presets)
        })

    if (!categoryObject) {
        throw new Error(`Missing presets array: ${categoryId}`)
    }

    const registeredPresets = getProperty(
        categoryObject,
        'presets'
    ).elements.map(element => {
        if (!ts.isIdentifier(element)) {
            throw new Error(`Unsupported preset reference: ${categoryId}`)
        }

        return element.text
    })

    // Read metadata from the preset files.

    const presetsPath = join(categoryPath, 'presets')
    const availablePresets = new Map()

    for (const file of readdirSync(presetsPath)) {
        if (!file.endsWith('.ts')) continue

        const source = parseFile(join(presetsPath, file))

        for (const [name, object] of getObjects(source)) {
            if (name.endsWith('_PRESET')) {
                availablePresets.set(name, object)
            }
        }
    }

    const categoryEntries = registeredPresets.map(name => {
        const preset = availablePresets.get(name)

        if (!preset) {
            throw new Error(
                `Preset ${name} not found in ${categoryId}`
            )
        }

        return {
            id: getString(preset, 'id'),
            name: getString(preset, 'name'),
            description: getString(preset, 'description'),
            categoryId
        }
    })

    if (
        new Set(categoryEntries.map(entry => entry.id)).size !==
        categoryEntries.length
    ) {
        throw new Error(`Duplicate preset IDs in ${categoryId}`)
    }

    entries.push(...categoryEntries)

    console.log(`${categoryId}: ${categoryEntries.length} presets`)
}

if (entries.length === 0) {
    throw new Error('No presets found')
}

const output = `// Automatically generated. Do not edit manually.

import type { PresetSearchEntry } from '../models/components/preset-search-entry'

export const PRESET_SEARCH_INDEX: readonly PresetSearchEntry[] =
${JSON.stringify(entries, null, 2)}
`

writeFileSync(outputPath, output, 'utf8')

console.log(
    '\\nSearch index generated: ' + entries.length + ' presets.'
)