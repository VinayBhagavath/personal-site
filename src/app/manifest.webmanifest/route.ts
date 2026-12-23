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
        background_color: '#faf9f5',
        theme_color: '#faf9f5',
        icons: [
            {
                src: withBasePath('/icon.jpeg'),
                sizes: 'any',
                type: 'image/jpeg',
            },
        ],
    }
    return Response.json(manifest, {
        headers: { 'Content-Type': 'application/manifest+json' },
    })
}
