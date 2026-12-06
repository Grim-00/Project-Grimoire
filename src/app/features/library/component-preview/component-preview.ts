import { Component, computed, input, signal } from '@angular/core';
import { ComponentPreset } from '../../../models/components/component-preset';
import { PreviewEnvironment } from '../../../models/preview-enviroment';
import { CHECKERBOARD_ENVIRONMENT, DEFAULT_PREVIEW_ENVIRONMENTS } from '../../../data/preview-environemnts';
import { NgComponentOutlet } from '@angular/common';
import { PreviewColor } from '../../../models/preview-color';

@Component({
  imports: [NgComponentOutlet],
  selector: 'app-component-preview',
  styleUrl: './component-preview.scss',
  templateUrl: './component-preview.html',
})
export class ComponentPreview {
  protected readonly copyFeedback = signal('')

  protected async copyColor(hex: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(hex)

      this.copyFeedback.set(`${hex} copied!`)
    } catch {
      this.copyFeedback.set('Copy failed')
    }
  }

  readonly preset = input.required<ComponentPreset>()

  private readonly selectedEnvironmentId = signal<string | null>(null)

  protected readonly environments = computed<readonly PreviewEnvironment[]>(() => [
    ...DEFAULT_PREVIEW_ENVIRONMENTS,
    ...(this.preset().previewEnvironments ?? [])
  ])

  protected readonly defaultEnvironment = computed<PreviewEnvironment>(() => {
    const defaultId = this.preset().defaultPreviewEnvironmentId
    return this.environments().find(env => env.id === defaultId) ?? CHECKERBOARD_ENVIRONMENT
  })

  protected readonly activeEnvironment = computed<PreviewEnvironment>(() => {
    const selectedId = this.selectedEnvironmentId()

    return this.environments().find(env => env.id === selectedId) ?? this.defaultEnvironment()
  })

  protected readonly minHeight = computed(() =>
    this.preset().previewMinHeight ?? 220
  )

  protected readonly activeColors = computed<readonly PreviewColor[]>(() => {
    const preset = this.preset()
    const environmentId = this.activeEnvironment().id

    return preset.previewColorOverrides?.[environmentId]
      ?? preset.previewColors
      ?? []
  })

  protected selectEnvironment(id: string) {
    this.selectedEnvironmentId.set(id)
    this.copyFeedback.set('')
  }

  protected resetEnvironment(): void {
    this.selectedEnvironmentId.set(null)
    this.copyFeedback.set('')

  }
}
