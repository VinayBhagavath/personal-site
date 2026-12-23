import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const newsreader = localFont({
    src: '../fonts/headings.woff2',
    variable: '--newsreader',
    weight: '500',
    adjustFontFallback: 'Times New Roman',
})

export const metadata: Metadata = {
    metadataBase: new URL(CONFIG.siteUrl),
    title: CONFIG.name,
    description: CONFIG.descriptionRaw,
    manifest: withBasePath('/manifest.webmanifest'),
    icons: {
        icon: withBasePath('/v.svg'),
        apple: withBasePath('/v.svg'),
    },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={newsreader.variable}>
            <body>{children}</body>
        </html>
    )
}
