/** Prefix asset URLs for GitHub Pages subpath deploys (e.g. /personal-site) */
export const basePath =
    process.env.NEXT_PUBLIC_BASE_PATH || process.env.BASE_PATH || ''

export function withBasePath(path: string) {
    const normalized = path.startsWith('/') ? path : `/${path}`
    return `${basePath}${normalized}`
}
