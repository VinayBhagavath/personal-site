import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import type { Metadata } from 'next'
import '@fontsource-variable/newsreader/standard.css'
import '@fontsource-variable/newsreader/standard-italic.css'
import '@fontsource-variable/dm-sans/standard.css'
import './globals.css'

export const metadata: Metadata = {
    metadataBase: new URL(CONFIG.siteUrl),
    title: CONFIG.name,
    description: CONFIG.descriptionRaw,
    manifest: withBasePath('/manifest.webmanifest'),
    icons: {
        icon: withBasePath('/icon.jpeg'),
        apple: withBasePath('/icon.jpeg'),
    },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
