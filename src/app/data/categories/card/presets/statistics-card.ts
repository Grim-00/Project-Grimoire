import { Component } from '@angular/core'
import type { ComponentPreset } from '../../../../models/components/component-preset'

export const STATISTICS_CARD_HTML = `
<article class="statistics-card">
  <div class="statistics-header">
    <span>Total revenue</span>

    <div class="statistics-icon">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m3 17 6-6 4 4 8-8"/>
        <path d="M15 7h6v6"/>
      </svg>
    </div>
  </div>

  <strong class="statistics-value">$24,580</strong>

  <svg
    class="statistics-chart"
    viewBox="0 0 240 70"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      class="statistics-chart-area"
      d="M0 60 L30 48 L65 53 L105 28 L145 38
        L190 17 L240 5 V70 H0 Z"
    />

    <path
      class="statistics-chart-line"
      d="M0 60 L30 48 L65 53 L105 28 L145 38
        L190 17 L240 5"
    />
  </svg>

  <div class="statistics-footer">
    <span class="statistics-change">↑ 12.8%</span>
    <span>from last month</span>
  </div>
</article>
`

export const STATISTICS_CARD_CSS = `
.statistics-card {
  box-sizing: border-box;

  width: 100%;
  max-width: 300px;
  padding: 24px;

  background: #ffffff;
  color: #18181b;

  border: 1px solid #e4e4e7;
  border-radius: 12px;

  font-family: system-ui, sans-serif;
}

.statistics-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  color: #71717a;
  font-size: 0.875rem;
}

.statistics-icon {
  display: grid;
  place-items: center;

  width: 32px;
  height: 32px;

  background: #dcfce7;
  color: #15803d;

  border-radius: 8px;
}

.statistics-value {
  display: block;

  margin: 10px 0 18px;

  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -1px;
}

.statistics-chart {
  display: block;

  width: 100%;
  height: 64px;

  margin-bottom: 16px;
}

.statistics-chart-area {
  fill: #dcfce7;
}

.statistics-chart-line {
  fill: none;
  stroke: #16a34a;
  stroke-width: 2;

  stroke-linecap: round;
  stroke-linejoin: round;

  vector-effect: non-scaling-stroke;
}

.statistics-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;

  color: #71717a;
  font-size: 0.75rem;
}

.statistics-change {
  color: #15803d;
  font-weight: 600;
}
`

@Component({
  selector: 'app-statistics-card-preview',
  template: STATISTICS_CARD_HTML,
  styles: [
    STATISTICS_CARD_CSS,
    ':host { display: block; width: min(100%, 300px); }'
  ],
})
export class StatisticsCardPreview {}

export const STATISTICS_CARD_PRESET: ComponentPreset = {
  id: 'statistics-card',
  name: 'Statistics Card',
  description: 'A dashboard card with key metrics and an inline SVG sparkline.',
  subcategoryIds: ['content'],

  html: STATISTICS_CARD_HTML,
  css: STATISTICS_CARD_CSS,
  previewComponent: StatisticsCardPreview,

  previewMinHeight: 340,

  previewColors: [
    { name: 'Background', hex: '#FFFFFF' },
    { name: 'Text', hex: '#18181B' },
    { name: 'Muted Text', hex: '#71717A' },
    { name: 'Chart Line', hex: '#16A34A' },
    { name: 'Chart Area', hex: '#DCFCE7' },
    { name: 'Positive Change', hex: '#15803D' }
  ]
}