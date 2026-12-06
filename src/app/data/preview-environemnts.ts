import { PreviewEnvironment } from "../models/preview-enviroment";
export const CHECKERBOARD_ENVIRONMENT: PreviewEnvironment = {
  id: 'checkerboard',
  name: 'Checkerboard',
  background: `repeating-conic-gradient(#e4e4e7 0% 25%, #ffffff 0% 50%) 0 0 / 24px 24px`,
}
export const LIGHT_ENVIRONMENT: PreviewEnvironment = {
  id: 'light',
  name: 'Light',
  background: '#ffffff',
}

export const DARK_ENVIRONMENT: PreviewEnvironment = {
  id: 'dark',
  name: 'Dark',
  background: '#18181b',
}

export const AURORA_ENVIRONMENT: PreviewEnvironment = {
  id: 'aurora',
  name: 'Aurora',
  background: `
        radial-gradient(
          circle at 30% 30%,
          #a78bfa 0 15%,
          transparent 16%
        ),
        radial-gradient(
          circle at 70% 70%,
          #ec4899 0 20%,
          transparent 21%
        ),
        linear-gradient(
          135deg,
          #312e81,
          #9333ea
        )
      `
}

export const SUNSET_ENVIRONMENT: PreviewEnvironment = {
  id: 'sunset',
  name: 'Sunset',
  background: `
        linear-gradient(
          135deg,
          #fb923c,
          #db2777,
          #4338ca
        )
      `
}

export const SAND_ENVIRONMENT: PreviewEnvironment = {
  id: 'sand',
  name: 'Sand',
  background: '#F5F0E6'
}

export const DEFAULT_PREVIEW_ENVIRONMENTS: PreviewEnvironment[] = [
  CHECKERBOARD_ENVIRONMENT,
  LIGHT_ENVIRONMENT,
  DARK_ENVIRONMENT
]