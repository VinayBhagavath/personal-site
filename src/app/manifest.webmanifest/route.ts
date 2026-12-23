import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import { getInitials } from '@/lib/utils'
import { MetadataRoute } from 'next'

export function GET() {
    const manifest: MetadataRoute.Manifest = {
        name: CONFIG.name,
        short_name: getInitials(CONFIG.name),
        description: CONFIG.descriptionRaw,
        start_url: withBasePath('/'),
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        icons: [
            {
                src: withBasePath('/v.svg'),
                sizes: 'any',
                type: 'image/svg+xml',
            },
        ],
    }
    return Response.json(manifest, {
        headers: { 'Content-Type': 'application/manifest+json' },
    })
}
