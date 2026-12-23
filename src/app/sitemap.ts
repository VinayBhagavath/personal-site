import { CONFIG } from '@/config'

export default function sitemap() {
    return [{ url: `${CONFIG.siteUrl}/` }]
}
