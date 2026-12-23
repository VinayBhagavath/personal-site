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

const shareImage = {
    url: new URL('share.jpg', CONFIG.siteUrl.replace(/\/?$/, '/')).href,
    width: 1200,
    height: 630,
    alt: 'Vinayak Bhagavath above a painted San Francisco skyline',
}

export const metadata: Metadata = {
    metadataBase: new URL(CONFIG.siteUrl),
    title: CONFIG.name,
    description: CONFIG.descriptionRaw,
    openGraph: { title: CONFIG.name, description: CONFIG.descriptionRaw, images: [shareImage] },
    twitter: { card: 'summary_large_image', images: [shareImage] },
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
