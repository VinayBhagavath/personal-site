import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const newsreader = localFont({
    src: '../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2',
    variable: '--newsreader',
    weight: '200 800',
    adjustFontFallback: 'Times New Roman',
})
const dmSans = localFont({
    src: '../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
    variable: '--dm-sans',
    weight: '100 1000',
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
        <html lang="en" className={`${newsreader.variable} ${dmSans.variable}`}>
            <body>{children}</body>
        </html>
    )
}
