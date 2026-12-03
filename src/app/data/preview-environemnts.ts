import { PreviewEnvironment } from "../models/components/preview-enviroment";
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

export const DEFAULT_PREVIEW_ENVIRONMENTS: PreviewEnvironment[] = [
    CHECKERBOARD_ENVIRONMENT,
    LIGHT_ENVIRONMENT,
    DARK_ENVIRONMENT
]