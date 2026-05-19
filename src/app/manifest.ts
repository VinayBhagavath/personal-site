import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import { getInitials } from '@/lib/utils'
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: CONFIG.name,
        short_name: getInitials(CONFIG.name),
        description: CONFIG.descriptionRaw,
        start_url: withBasePath('/'),
        display: 'standalone',
        background_color: '#0a0a0a',
        theme_color: '#0a0a0a',
        icons: [
            {
                src: withBasePath('/icon.jpeg'),
                sizes: 'any',
                type: 'image/jpeg',
            },
        ],
    }
}
