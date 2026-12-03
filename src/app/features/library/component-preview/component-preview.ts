import { Component, computed, input, signal } from '@angular/core';
import { ComponentPreset } from '../../../models/components/component-preset';
import { PreviewEnvironment } from '../../../models/components/preview-enviroment';
import { CHECKERBOARD_ENVIRONMENT, DEFAULT_PREVIEW_ENVIRONMENTS } from '../../../data/preview-environemnts';
import { NgComponentOutlet } from '@angular/common';

@Component({
  imports: [NgComponentOutlet],
  selector: 'app-component-preview',
  styleUrl: './component-preview.scss',
  templateUrl: './component-preview.html',
})
export class ComponentPreview {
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
    this.preset().previewMinHeight ?? 140
  )

  protected selectEnvironment(id: string) {
    this.selectedEnvironmentId.set(id)
  }

  protected resetEnvironment(): void {
    this.selectedEnvironmentId.set(null)
  }
}
